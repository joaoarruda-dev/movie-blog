import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const posts = [
      {
        id: '1',
        title: 'Pulp Fiction',
        content: 'Uma obra-prima cinematográfica que revolucionou a narrativa não-linear. Tarantino constrói um mosaico de histórias interligadas com diálogos afiados e uma trilha sonora impecável. A química entre John Travolta e Samuel L. Jackson é magnética, criando momentos tanto de tensão quanto de humor negro. Uma experiência cinematográfica inesquecível que redefiniu o cinema dos anos 90.',
        slug: 'pulp-fiction',
        createdAt: '2024-03-15T10:00:00Z',
        updatedAt: '2024-03-15T10:00:00Z'
      },
      {
        id: '2',
        title: 'Kill Bill: Volume 1',
        content: 'Tarantino presta uma homenagem visceral aos filmes de artes marciais e spaghetti westerns. Uma sinfonia de violência coreografada com precisão cirúrgica, onde cada luta é uma dança mortal. Uma Thurman entrega uma performance física extraordinária como A Noiva, numa jornada de vingança que é ao mesmo tempo brutal e poeticamente bela.',
        slug: 'kill-bill-volume-1',
        createdAt: '2024-03-14T10:00:00Z',
        updatedAt: '2024-03-14T10:00:00Z'
      },
      {
        id: '3',
        title: 'Django Unchained',
        content: 'Um western revisionist que confronta o passado escravocrata americano com a assinatura estilística inconfundível de Tarantino. Jamie Foxx e Christoph Waltz formam uma dupla cativante, navegando por um sul antebellum retratado com brutalidade honesta. O filme equilibra momentos de comédia com crítica social mordaz, resultando numa experiência cinematográfica provocativa e necessária.',
        slug: 'django-unchained',
        createdAt: '2024-03-13T10:00:00Z',
        updatedAt: '2024-03-13T10:00:00Z'
      },
      {
        id: '4',
        title: 'Inglourious Basterds',
        content: 'Uma história alternativa da Segunda Guerra Mundial que é puro Tarantino em sua essência. Christoph Waltz rouba cada cena como o Coronel Hans Landa, criando um dos vilões mais memoráveis do cinema moderno. O filme constrói tensão através de diálogos extensos e culmina numa fantasia de vingança judaica contra o regime nazista. Uma obra audaciosa que reescreve a história com estilo.',
        slug: 'inglourious-basterds',
        createdAt: '2024-03-12T10:00:00Z',
        updatedAt: '2024-03-12T10:00:00Z'
      },
      {
        id: '5',
        title: 'Once Upon a Time in Hollywood',
        content: 'Uma carta de amor nostálgica à Era Dourada de Hollywood, onde Tarantino explora temas de mudança e obsolescência na indústria cinematográfica. Leonardo DiCaprio e Brad Pitt entregam performances nuançadas como uma dupla improvável de ator e dublê. O filme funciona como uma meditação melancólica sobre o fim de uma era, pontilhada com o humor e estilo visual característicos do diretor.',
        slug: 'once-upon-a-time-in-hollywood',
        createdAt: '2024-03-11T10:00:00Z',
        updatedAt: '2024-03-11T10:00:00Z'
      },
      {
        id: '6',
        title: 'Reservoir Dogs',
        content: 'O filme de estreia que anunciou a chegada de um novo talento revolucionário. Com um orçamento mínimo, Tarantino criou um thriller claustrofóbico que brinca com a cronologia e explora a psicologia de criminosos em crise. A tensão é palpável do início ao fim, construída através de diálogos inteligentes e uma estrutura narrativa que influenciaria uma geração inteira de cineastas.',
        slug: 'reservoir-dogs',
        createdAt: '2024-03-10T10:00:00Z',
        updatedAt: '2024-03-10T10:00:00Z'
      },
      {
        id: '8',
        title: 'Jackie Brown',
        content: 'Uma adaptação elegante e madura do romance de Elmore Leonard, onde Tarantino demonstra sua versatilidade como diretor. Pam Grier brilha como uma comissária de bordo que se vê envolvida em um esquema de contrabando. O filme é uma meditação sobre envelhecimento, sobrevivência e segunda chances, com um ritmo mais contemplativo que marca a evolução artística do diretor.',
        slug: 'jackie-brown',
        createdAt: '2024-03-08T10:00:00Z',
        updatedAt: '2024-03-08T10:00:00Z'
      },
      {
        id: '9',
        title: 'The Hateful Eight',
        content: 'Um western de câmara que funciona como uma peça teatral cinematográfica, onde oito estranhos ficam presos durante uma nevasca. Tarantino constrói um mistério psicológico tenso, explorando temas de justiça, preconceito e paranoia no pós-Guerra Civil americana. A cinematografia em 70mm Ultra Panavision e a trilha sonora de Ennio Morricone elevam a experiência a níveis épicos.',
        slug: 'the-hateful-eight',
        createdAt: '2024-03-07T10:00:00Z',
        updatedAt: '2024-03-07T10:00:00Z'
      }
    ];

    return NextResponse.json({ 
      posts,
      total: posts.length,
      success: true 
    });
  } catch (error) {
    console.error('Erro ao buscar posts:', error);
    
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        success: false 
      },
      { status: 500 }
    );
  }
}
