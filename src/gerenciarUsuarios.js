//const usuarios = ['Matheus', 'Marcos', 'Lucas', 'João'];

const usuarios = [
    {
        nome: 'Matheus', 
        email: 'matheus@gmail.com'
    }, 
    {
        nome: 'Marcos', 
        email: 'marcos@gmail.com'
    }, 
    {
        nome: 'Lucas', 
        email: 'lucas@gmail.com'
    }, 
    {
        nome: 'João', 
        email:'joao@gmail.com'
    }
];

function retornarUsuarios() {
    return usuarios;
}

function adicionarNovoUsuario(usuario) {
    usuarios.push(usuario);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}