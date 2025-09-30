const liste = document.querySelector('#liste')
const url = "http://localhost:3000/personnes"

async function afficherPersonnes() {
    console.log("function");
    // appel de l'API  REST
    const reponse = await fetch(`${url}`);
   // Parser les donnes
    const personnes = await reponse.json();
    console.log(personnes);
    for (const p of personnes) {
        addToList(liste, p)
               
    }
}

async function ajouter() {

    const nom = document.querySelector("#nom")
    const prenom = document.querySelector("#prenom")
    const age = document.querySelector("#age")

    const obj = { nom: nom.value, prenom: prenom.value, age: age.value }

    console.log(JSON.stringify(obj));
    const reponse = await fetch(`${url}`, {
        method: 'POST',
        body: JSON.stringify(obj),
        mode: "cors",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (reponse.status==201) {
        const personne = await reponse.json();
        addToList(liste, personne)
    }else{
        alert('Probleme d\'insertion')
    }

}

function addToList(ul, personne) {
    const li = document.createElement('li')
    li.innerHTML = `${personne.prenom} ${personne.nom}`
    ul.appendChild(li)

    const button = document.createElement('button')
    button.innerHTML = 'Supprimer'
    li.appendChild(button)

    button.onclick = async () => suprimer(liste, li, personne)
       
    
}

async function suprimer(ul, li, personne) {
    const reponse = await fetch(`${url}/${personne.id}`, {
        method: 'DELETE',    // databaseden silmek icin
        mode: "cors",
    });
    if (reponse.status == 204) {
        alert(`La personne ${personne.prenom} ${personne.nom}  a été supprimée avec succès`)
        ul.removeChild(li) // direk frontenden silmek icin  sayfayi yenilemeye gerek yok
    } else {
        alert(`La personne ${personne.prenom} ${personne.nom} n'existe pas`)
    }
}