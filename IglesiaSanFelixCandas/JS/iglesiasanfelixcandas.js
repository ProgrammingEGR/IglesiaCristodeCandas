const imagenes = ["IMG/Iglesia_de_San_Félix_de_Candás.jpg", "IMG/666378846_122265500162059720_3070644111209262931_n.jpg", "IMG/Iglesia_de_San_Félix,_Candás.jpg", "IMG/094fac779615ea1e978f68b6688dada3.webp", "IMG/9dc7a7d1-7a2d-4502-ad32-18d1ed91d53a_alta-libre-aspect-ratio_default_0_x744y546-156040685.jpg", "IMG/7346093704_5ff9e051c9_b.jpg"];

let indice = 0;

const principal = document.getElementById("principal");

function mostrar(posicion){
    indice = posicion;
    principal.src = imagenes[indice];
}

function siguiente(){
    indice++;

    if (indice >= imagenes.length){
        indice = 0;
    }
    
    mostrar(indice);
}

function anterior(){
    indice--;

    if (indice <= O){
        indice = imagenes.length -1;
    }

    mostrar(indice);
}