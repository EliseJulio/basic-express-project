const greetNameController = (req, res) => {
    res.writeHead(200, {'Content-Type' : 'text/plain' });
    res.end('Hello, EliseJulio!');
}; 

module.exports = greetNameController;