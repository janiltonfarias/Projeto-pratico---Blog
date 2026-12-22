const express = require("express")
const router = express.Router()
const mongoose = require("mongoose")
require("../models/categoria") // ATEN"CAO <==
const Categoria = mongoose.model("categorias")

router.get('/', (req, res) => {
    res.render("admin/index")
})

router.get('/posts', (req, res) => {
    res.send("Pagina de posts")
})

router.get('/categorias', (req, res) => {
    res.render("admin/categorias")
})

router.post("/categorias/nova", (req, res) => {

    var erros = []

    if(!req.body.nome || typeof req.body.nome == undefined || req.body.nome == null){
        erros.push({texto: "Nome invalido"})
    }

    if(!req.body.slug || typeof req.body.slug == undefined || req.body.slug == null){
        erros.push({texto: "Slug invalido"})
    }

    if(erros.length > 0){
        res.render("admin/addcategorias", {erros: erros})
    }else{
        const novaCategoria = {
            nome: req.body.nome,
            slug: req.body.slug
        }

        new Categoria(novaCategoria).save().then(() => {
            req.flash("success_msg", "Categoria criada com sucesso")
            res.redirect("/admin/categorias")        
        }).catch((err) => {
            req.flash("error_msg", "Houvve um erro ao salvar a categoria, tente novamente!")
            res.redirect("/admin")
        
        })
    }

    
})

router.get('/categorias/add', (req, res) => {
    res.render("admin/addcategorias")
})

module.exports = router