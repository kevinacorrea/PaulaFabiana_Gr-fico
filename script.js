let alunos = [];
let indexEdicao = null;
const ctx = document.getElementById("grafico").getContext("2d");

const grafico = new Chart(ctx, {
    type: "bar",

    data: {
        labels: [],

        datasets: [{
            label: "Média dos Alunos",
            data: [],
            borderWidth: 1,
            borderRadius: 8
        }]
    },

    options: {

        responsive: true,

        scales: {
            y: {
                beginAtZero: true,
                max: 10
            }
        },

        plugins: {

            legend: {
                display: true
            },

            datalabels: {

                anchor: "end",
                align: "top",

                color: "black",

                font: {
                    weight: "bold",
                    size: 14
                },

                formatter: function (value) {
                    return value.toFixed(1);
                }
            }
        }
    },

    plugins: [ChartDataLabels]
});

function removerAluno(index) {

    const confirmar = confirm(
        `Deseja remover o aluno ${alunos[index].nome}?`
    );

    if (confirmar) {

        alunos.splice(index, 1);

        indexEdicao = null;

        atualizarTabela();
        atualizarGrafico();
    }
}

function editarAluno(index) {

    const aluno = alunos[index];

    document.getElementById("nome").value = aluno.nome;

    document.getElementById("nota1").value = aluno.nota1;

    document.getElementById("nota2").value = aluno.nota2;

    document.getElementById("nota3").value = aluno.nota3;

    document.getElementById("nota4").value = aluno.nota4;

    indexEdicao = index;
}

document
    .getElementById("formAluno")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value;

        const nota1 = Number(
            document.getElementById("nota1").value
        );

        const nota2 = Number(
            document.getElementById("nota2").value
        );

        const nota3 = Number(
            document.getElementById("nota3").value
        );

        const nota4 = Number(
            document.getElementById("nota4").value
        );

        const media =
            (nota1 + nota2 + nota3 + nota4) / 4;

        let situacao = "";
        let classe = "";

        if (media >= 7) {

            situacao = "Aprovado";
            classe = "aprovado";

        } else if (media >= 5) {

            situacao = "Recuperação";
            classe = "recuperacao";

        } else {

            situacao = "Reprovado";
            classe = "reprovado";
        }

        const novoAluno = {

            nome,
            nota1,
            nota2,
            nota3,
            nota4,
            media,
            situacao,
            classe
        };

        if (indexEdicao !== null) {

            alunos[indexEdicao] = novoAluno;
            indexEdicao = null;

        } else {

            alunos.push(novoAluno);
        }

        atualizarTabela();
        atualizarGrafico();

        document.getElementById("formAluno").reset();
    });

function atualizarTabela() {

    const tabela =
        document.getElementById("tabelaAlunos");

    tabela.innerHTML = "";

    alunos.forEach(function (aluno, index) {

        tabela.innerHTML += `

        <tr>

            <td>${aluno.nome}</td>

            <td>${aluno.nota1}</td>

            <td>${aluno.nota2}</td>

            <td>${aluno.nota3}</td>

            <td>${aluno.nota4}</td>

            <td>${aluno.media.toFixed(1)}</td>

            <td class="${aluno.classe}">
                ${aluno.situacao}
            </td>

            <td>

                <button onclick="editarAluno(${index})">
                    Editar
                </button>

                <button onclick="removerAluno(${index})">
                    Remover
                </button>

            </td>

        </tr>
        `;
    });
}
function atualizarGrafico() {

    grafico.data.labels = alunos.map(
        aluno => aluno.nome
    );

    grafico.data.datasets[0].data = alunos.map(
        aluno => aluno.media
    );

    grafico.data.datasets[0].backgroundColor =
        alunos.map(aluno => {

            if (aluno.media >= 7) {
                return "#2ecc71";
            }

            if (aluno.media >= 5) {
                return "#f39c12";
            }

            return "#e74c3c";
        });

    grafico.update();
}