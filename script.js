// pegando todos os itens-menu (li)

var menuItem = document.querySelectorAll('.item-menu')

function selectLink(){
    menuItem.forEach((item) =>
        item.classList.remove('ativo')
    
    )
    this.classList.add('ativo')
}

menuItem.forEach((item) =>
    item.addEventListener('click', selectLink)
)



// forEach faz uma varredura nas arrays/vetores

// selectLink remove a class ativo de um item nao clicado e adicionando a classe ativo num item que cliquei

// remove remove alguma class específica no html/css

// this




//  para expandir o menu

var btnExpandir = document.querySelector('#btn-expandir')

// pegar a classe do nav

var menuSide = document.querySelector('.menu-lateral')

btnExpandir.addEventListener('click' , function(){
    menuSide.classList.toggle('expandir')
})

// toggle serve para adicionar ou remover a classe 'expandir' do menu lateral