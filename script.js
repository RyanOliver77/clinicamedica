function show(sec){
 document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
 document.getElementById(sec).classList.add('active');
}

let pacientes = [];
let medicos = [];
let consultas = [];

function addPaciente(){
 let nome = document.getElementById('nomePaciente').value;
 let idade = document.getElementById('idadePaciente').value;
 pacientes.push({nome, idade});
 renderPacientes();
}

function renderPacientes(){
 let div = document.getElementById('listaPacientes');
 div.innerHTML = pacientes.map(p=>`<div class='card'>${p.nome} - ${p.idade}</div>`).join('');
}

function addMedico(){
 let nome = document.getElementById('nomeMedico').value;
 let esp = document.getElementById('especialidadeMedico').value;
 medicos.push({nome, esp});
 renderMedicos();
}

function renderMedicos(){
 let div = document.getElementById('listaMedicos');
 div.innerHTML = medicos.map(m=>`<div class='card'>${m.nome} - ${m.esp}</div>`).join('');
}

function addConsulta(){
 let paciente = document.getElementById('pacienteConsulta').value;
 let medico = document.getElementById('medicoConsulta').value;
 let data = document.getElementById('dataConsulta').value;
 consultas.push({paciente, medico, data});
 renderConsultas();
}

function renderConsultas(){
 let div = document.getElementById('listaConsultas');
 div.innerHTML = consultas.map(c=>`<div class='card'>${c.paciente} com ${c.medico} em ${c.data}</div>`).join('');
}
