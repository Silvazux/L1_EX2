var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
    res.render("pages/index",
        { retorno: null, valores: { Dia: "" } });
});

router.post("/Dia", function (req, res) {

    let Dia = req.body.Dia; 

    let numero = parseInt(req.body.Dia);

    let resultado = "";

    switch(numero){

        case 1:
            resultado = "Domingo!";
            break;

        case 2:

            resultado = "Segunda!";
            break;

        case 3:

            resultado = "Terça!";
            break;

        case 4:

            resultado = "Quarta!";
            break;

        case 5:

            resultado = "Quinta!";
            break;
        
        case 6:

            resultado = "Sexta!";
            break;
        
        case 7:

            resultado = "Sábado!";
            break;
        
         default:
          
            resultado = "Dia inválido";
            break;
 
    }

    res.render("pages/index", {
        retorno: resultado,
        valores: {Dia: Dia}
    });

});



module.exports = router;