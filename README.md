- Após baixar o projeto entre na pasta dele abrindo o terminal e usando o comando para entrar nela
exemplo: 
    C:\User\mathe
        cd catalogo-livros
            C:\User\mathe\catalogo-livros

- Dentro da pasta você pode rodas a aplicação com o comando padrão de react + vite
    * npm run dev
Assim vai gerar um local host, você pode tanto copiar e colar a url no seu navegador quanto segurar ctrl + botão esquerdo do mouse em cima da url que vai abrir o projeto

- Dentro do Catálogo de Livros terá como default o livro de duna para servir de exemplo da aplicação
- O usuario pode adicionar livros novos clicando no botão, + Adicionar Livro, que vai abrir uma janela nova onde deve ser preenchido, Titutlo, Autor, Url da capa, Descrição, e selecionar o Gênero do livro.
    Obrigatoriamente o usuario deve preencher ao menos os campos, titulo e selecionar um gênero para validar a entrada de um livro novo
    Ao mesmo tempo pode-se cancelar a incerssão de um livro com o botão de X no canto superior direito ou cancelar no inferior esquerdo

- Ao lado deste existe o botão filtros com o titulo, Todos os generos onde o usuario pode selecionar um gênero literario e com isso filtrar apenas o que quer por gênero 

- Tendo acrescentado um livro novo ao catalogo existe as opções de editar que abrem a mesma janela que a de adicionar mas desta vez para fazer alterações 
- E o botão de excluir onde o usuario pode deletar o livro

- Ao lado do último existe o botão de favoritar, se o usuario escolher favoritar o livro em questão, ele permanece gravado na aplicação via localStorage, então mesmo que a pagina seja atualizada ou feche e abra de novo o projeto, este livro continuará na lista, do contrario ele some 
    Também quando se favorita um livro é criado uma sessão/lista separada que evidencia os livros favoritados

