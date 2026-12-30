// arquivo que funciona como manual de instruções para o astro encontrar e manipular os posts.

import { defineCollection } from 'astro:content'; // cria coleções (como se fossem gavetas)
import { glob } from 'astro/loaders'; // varre as pastas procurando .md
import { z } from 'astro/zod'; // define os campos no topo dos arquivos .md

// molde padrão para os posts (textos, histórico e desenhos), para evitar repetição:
const postSchema = ({ image }: { image: any }) => z.object ({
    title: z.string(), // exige title e o define como string (texto)
    category: z.string(), 
    pubDate: z.coerce.date(), // lê e define pubDate como convertível ao formato date do javascript (UTC padrão). na hora de chamar em um .astro, lembrar de usar ".toLocaleDateString('pt-BR')"
    upDate: z.coerce.date().nullish(),  // nullish aceita vazio e ausente
    tags: z.array(z.string()).nullish(), // define tags como array (lista de palavras) permitindo lista vazia
    description: z.string().nullish(),
    gallery: z.array(z.object({
        image: image(),
        caption: z.string().nullish(),
    })).nullish(),
});
// busca pela coleção de textos:
const textos = defineCollection ({
    loader: glob ({ pattern: '**/*.md', base: './src/content/textos' }),
    schema: postSchema,
});
// busca pela coleção de desenhos:
const desenhos = defineCollection ({
    loader: glob ({ pattern: '**/*.md', base: './src/content/desenhos' }),
    schema: postSchema,
});
// busca pela coleção de histórico, para controle de alterações:
const historico = defineCollection ({
    loader: glob ({ pattern: '**/*.md', base: './src/content/historico' }),
    schema: postSchema,
});
// o export torna o valor disponível para outros arquivos:
export const collections = { textos, desenhos, historico }; 
