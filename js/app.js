/*
    Etapa 1.Valor informado
    Etapa 2.Categoria selecionada
    Etapa 3.Impedir números negativos
    Etapa 4.Valor aprece na categoria correta
    Etapa 5.Armazenar os valores
    Etapa 6.Atualizar os valores
    Etapa 7.Limpar os campos
*/

import { Categoria, ListaGastosPorCategoria } from './classes.js';
import {valorNegativo, atualizarInterface } from './utils.js';

const gastosPorCategoria = new ListaGastosPorCategoria(new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros"),)

const formulario = document.querySelector("form")

formulario.addEventListener("submit", (event) => {
    event.preventDefault()

    const valorInformado = Number(formulario.elements.valor.value)
    const categoriaInformada = formulario.elements.categoria.value

    if (valorNegativo(valorInformado)) {
        alert("Valor inválido")
        return
    }

    const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada)
    categoria.adicionarValor(valorInformado)

    atualizarInterface(gastosPorCategoria)
    formulario.reset()
})

