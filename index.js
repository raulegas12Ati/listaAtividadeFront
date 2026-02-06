async function cadastrarCompromisso() {
    const titulo = document.getElementById('titulo').value
    const horario = document.getElementById('horario').value

    if (!titulo || !horario) {
        alert('Por favor, preencha todos os campos!')
        return
    }

    const diaSemana = sessionStorage.getItem('diaSemana')

    const compromisso = {
        titulo: titulo,
        horario: horario,
        diaSemana: diaSemana
    }

    try {
        const response = await fetch('http://localhost:3000/cadastrarCompromisso', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(compromisso)
        })

        if (response.ok) {
            const data = await response.json()
            console.log('Compromisso enviado com sucesso:', data)
            alert('Compromisso cadastrado com sucesso!')
            fetchCompromissos()
        } else {
            console.error('Erro ao enviar compromisso:', response.status)
            alert('Erro ao cadastrar compromisso')
        }
    } catch (error) {
        console.error('Erro na requisição:', error)
        alert('Erro na conexão com o servidor')
    }
}

async function fetchCompromissos() {
    const diaSemana = sessionStorage.getItem('diaSemana')

    const response = await fetch('http://localhost:3000/buscarCompromisso', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(diaSemana)
    }).then(response => response.json())

    const { results, error } = response

    if (error) {
        console.log(error)
        return
    }

    const compromissosDoDia = results
    mostraCompromissos(results)
}

function mostraCompromissos(results) {
    const conteiner = document.querySelector(".page-content")
    const form = document.getElementById('formularioCompromisso')
    if (!conteiner || form) return

    for(let i = 0; i < results.length; i = i+1){
        conteiner.innerHTML += `
        <div class="page-card">
            <h2>${results[i].titulo}</h2>
            <p class="horario">${results[i].horario}</p>
        </div>
    `
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const btnVoltar = document.getElementById('btnVoltar')
    if (btnVoltar) {
        btnVoltar.href = document.referrer || '../index.html'
    }
    fetchCompromissos()
})