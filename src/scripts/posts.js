import { getCollection } from 'astro:content';

// reúne textos e desenhos numa só lista e deixa a função disponível para outros arquivos:
export async function getAllSortedPosts() {
    const textos = await getCollection('textos');
    const desenhos = await getCollection('desenhos');
    // reune as duas listas numa só:
    const allPosts = [ ...textos, ...desenhos ];
    
    return allPosts.sort(
    // valueOf transforma em número puro, para substrair (-):
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
    );  /*  b - a (decrescente): se o resultado da soma por positivo (b mais recente), b passa na frente de a; se for negativo (a mais recente), a fica na frente; se for zero (mesma data), a ordem não muda. no fim, o índice 0 da lista (allPosts) será o mais recente.
        */
}
// agrupa todos os posts por categoria:
export async function getPostsByCategory() {
    const allPosts = await getAllSortedPosts();
    const grouped = {}; // caixa vazia que receberá 
    
    for (const post of allPosts) { // loop executado em todos os posts, um de cada vez:
        const category = post.data.category;
        if (!grouped[category]) { grouped[category] = []; } // se não houver um elemento para a categoria dentro de grouped, cria uma vazia
        grouped[category].push(post); // coloca (push) o post atual dentro do elemento correspondente em grouped
    }
    return grouped; // ao fim do loop, devolve grouped organizada, ex.: {categoria1: [post1, post2], categoria 2: [post3]}
}
// recebe a lista ordenada de posts e o post atual:
export function getNeighborPosts(list, currentPost) {
    const index = list.findIndex(
        // para cada post (p) da lista, testa se o id é igual ao atual e (&&) se a collection é igual:
        (p) => p.id === currentPost.id && p.collection === currentPost.collection
    );
    return { // usa um operador ternário (condição ? valorSeVerdadeiro : valorSeFalso) para obter os vizinhos:
        newer: index > 0 ? list[index -1] : null, // como o post mais recente será o 0 da lista, se index for menor que 0, não há "mais recente" (devolve null)
        older: index!== -1 && index < list.length - 1 ? list[index + 1] : null, // se o index for = o último valor da lista -1 (porque a lista começa do 0), o post é o último da lista, então não há "mais antigo" (devolve null)
    };
}