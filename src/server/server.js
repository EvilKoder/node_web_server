const express = require('express');
const path = require('path');

const startServer = (options) =>{
    const {port, public_path='public'} = options
    
    const app = express() //incluimos todo el contenido de express aqui

    app.use(express.static(public_path))

    app.get(port, (req, res) =>{
        const indexPath = path.join(__dirname + `../../../${public_path}/index.html`);
        res.sendFile(indexPath);
    })

    app.listen(port, ()=>{
        console.log(`Escuchando en puerto ${port}`)
    })
}

module.exports = {
    startServer
}