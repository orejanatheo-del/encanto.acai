function pedir(produto, preco) {

    const telefone = "5544999390797";


    const mensagem =
        `Olá! Gostaria de pedir: ${produto}. Preço: ${preco}.`;


    const link =
        `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;


    window.open(link, "_blank");

}


const filters =
    document.querySelectorAll(".filter");


const products =
    document.querySelectorAll(".product");


filters.forEach(filter => {


    filter.addEventListener("click", () => {


        filters.forEach(item => {

            item.classList.remove("active");

        });


        filter.classList.add("active");


        const category =
            filter.dataset.category;


        products.forEach(product => {


            const show =
                category === "todos" ||
                product.dataset.category === category;


            product.style.display =
                show ? "block" : "none";

        });

    });

});


const menuBtn =
    document.getElementById("menuBtn");


const nav =
    document.getElementById("nav");


menuBtn.addEventListener("click", () => {

    nav.classList.toggle("mobile-active");

});


document.querySelectorAll("nav a").forEach(link => {


    link.addEventListener("click", () => {

        nav.classList.remove("mobile-active");

    });

});