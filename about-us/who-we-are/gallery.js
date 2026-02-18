// Dados da galeria de momentos para a página "Quem Somos"
const galleryData = {
    // Todos os momentos da galeria
    moments: [
        {
            id: 12,
            title: 'Festival de Xadrez',
            description: '5º Festival de Xadrez coordenado pela Comissão de Esporte e Lazer do Lions Clube de Tatuí',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh1qUScXr6fqMGAWVFHaWy0_F87agOCMDTS_CS3i2n1chbGykbukUDRCxbPV_kthbzyptQL_z3fNGMIKbF1DAtcpqg3zCx8dhSomOYWmbJd7DD3nUGKeh56cZE1RTxCGiZ9ogICa7kS2obxPchczrMGKuBFEnHcIaHiXcFgxFZBcK45czvrQJ2-YeC-5q7Y/s600/18%20-%20fdcc4949-5e94-4cc2-a23e-3324d0cb9c5d.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/07/5-festival-de-xadrez.html'
        },
        {
            id: 11,
            title: 'Baile de Gala de 70 Anos do Lions Clube de Tatuí',
            description: 'Noite agradável do baile de gala com participação de Dirigentes Leonísticos',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjH7CALVrwKVbQZIqyAB-AahMj8KwudKGzSEOMw2idLLRfGZxw1-Bm_tkTA8tll0NpHLFbuWEqryD4Mt17GQf55iYj35fFt0OYAb48Lr4NZ7L563VSCj0ZMK6qZOd8632uHNSWmnnP_iP6gYZdjDlgyISfamoRZ3oP_izXuwFjRkmTk2SarYvyy_fU-4Tgv/s600/25%20-%20Baile%2070%20anos%20028.JPG',
            link: 'https://lionsclubetatui.blogspot.com/2025/09/baile-de-gala-70-anos.html'
        },
        {
            id: 10,
            title: 'Desfile de Inclusão',
            description: 'Desfile de Inclusão da Escola Estadual Prof. Ary de Almeida Sinisgalli',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfrypOx0wmfAKhsoNQSL-tQOPy6e7yZjmTTkL1V_dV4vJ8W4GLzxzh43dMmbFSbxOZw6Nb17Olc-gDaD6BObYaHbVVlcW1NqpEAT91tkwiYjMlT2YFDOkQ0wmPWjnPxeTwsqg7feCPMn5xhi59aWyZF8q2LePfnWp1jKNzvk9_L-q07Qo3oWjVIO0D8p2H/s600/3%20-%206fd6243c-ca2a-4c87-934e-fd769944b013.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/11/desfile-de-inclusao.html'
        },
        {
            id: 9,
            title: 'Feira da Saúde',
            description: 'Companheiros do LC Tatuí prestigiaram a Feira da Saúde em Boituva',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEju3LDvYX_NVWGQrLhYt1C0l10u34ovBokOxmdN5E6FVGLGx_dGpNJ_Ih4Cxx0jnVLHFAHA1T5GKbcVN0Nf_MZLO_bz7Rcnfhxjm38-i42UAWPCyiXDztWE2o1DvxzHF_J7CtfZfVJR5ktm98ZvdgAR2feFepj59UVv2WYBAO_e4qGXdBi0t7BFl63Og7Ds/s600/4%20-%200046c7af-6ad0-4421-a213-538930ee9ec8.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/05/feira-da-saude-boituva.html'
        },
        {
            id: 8,
            title: 'Festival de Judô Biriba',
            description: 'Reuniram-se na sede do Lions Clube de Tatuí crianças de até 7 anos para uma apresentação de judô',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgu4k150GbB9Keaakjx5uvFU6_HJ8GjKaZp8ywb3SV4R-2U-PMVMKQ42E3dPC9bzFjoUAnZqgAYv9KAC-8yda0CeAWKznOQoaR5qh256yUa8rPItTQD54jXARFU_YWa7miQ-_4zaCSKq2j_u8JTpPKJCMXSPLMsm9kL3tGDXUrkNWWPbcRnEZxaTba0JpBa/s600/19%20-%20Festival%20de%20Jud+%C2%A6%20020.JPG',
            link: 'https://lionsclubetatui.blogspot.com/2025/09/festival-de-judo-biriba.html'
        },
        {
            id: 7,
            title: '7º Festa Beneficente',
            description: 'No Clube de Campo de Tatuí, foi realizada a festa para arrecadação de fundos para o Recanto do Bom Velhinho',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgX-IePIRhk0GkoGfJFUC1IDt78OS6oksSxpbuQfc18U3Mq7HYV696otwQ3r6PC8owJkstBp42HGi_LgrJf7eqEpZAxyi6aoN3PvmD0TuSZc7AQnjj3hBOcAW0c-8KHBImkLqYdoNXmSkRp7K0RmJCM7_wHHg11tBqnzAx0R_8nQPvcB3M3gjKfJ7bbI6pr/s600/1%20-%2025%20de%20Outubro%20036.JPG',
            link: 'https://lionsclubetatui.blogspot.com/2025/10/7-festa-beneficente.html'
        },
        {
            id: 6,
            title: 'Cartaz Sobre a Paz',
            description: 'Concurso proposto aos jovens para compartilhar o que a PAZ significa para eles por meio da arte',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhUslAnA0DafGd-zMO7rOdPUloLl-Xo4hSaf_f-Blhl2Ahzt5KkdAU8YlqxgI2jIo6Rh73HALk0Zp3J0QocdZ9mX7JU8Z6_T3YwJLugGt8OCb2LT-HuAg003dwv4ZzSlvFpWu6KuVHhyrwZSPO5RY8EJr1LgKdK3cK2FUP5jYilvP9DMPe3ZrXZ5aPbgHS/s600/7%20-%20cartaz%20sobre%20a%20paz%20006.JPG',
            link: 'https://lionsclubetatui.blogspot.com/2025/10/cartaz-sobre-paz.html'
        },
        {
            id: 5,
            title: 'Visita ao Clube de Mães',
            description: 'A equipe Feminina RENOVAÇÃO visitaram o Clube de Mães "Clélia Carrara" do Lions Clube de Votorantim',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEibsm9BkhsTdG79mMgw3qs011Gycjda9GKUjMhcpKGP7GI43yZmTrrAWl_mkDlb1SiS7ZJwLZDXXZhyphenhyphenC7YnW-3UWIm2zoWtFcLeUhzWKQYm3b0gb8IWVOK5C66_ZSh-q3uWwsNncIlw-IZ802ARNREcxW3QBgrMgE7iqKQN_5fK9SNOtucahMxb6OEv8Rgm/s600/2%20-%202a468277-5540-47a4-b954-f72a489e42c6.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/04/visita-ao-clube-de-maes.html'
        },
        {
            id: 4,
            title: 'Caminhada "MULHER, NÃO SE CALE"',
            description: 'O LC Tatuí esteve presente na caminhada para conscientização e apoio à luta contra a violência contra a mulher',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUHBrvuLc4kNp1JiUtmHQezyv_Tt4FL7o35E-BDojucFzWlidWMWX9hImD6gXiWC3013lhVoZ2JFxyFMyqj2AAVLlVDqxv3DXqFIoYovRyFzl10WWF11THSL8wG2H_71b53NDXo59yW3RM3FbIz-fRvcwwdBvxptBBPgrgtkt4EropahiFcP5HvoN8Y-dZ/s600/3%20-%206563dac6-6f61-4d67-bfad-453896150251.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/03/caminhada-mulher-nao-se-cale.html'
        },
        {
            id: 3,
            title: 'Projetos Educacionais Ambientais',
            description: 'Promovendo a educação ambiental na cidade, envolvendo a coleta, seleção, organização e germinação de sementes',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUYglcJqYpgDxA4Jo723GqrXXO1k-E3GXsZjZCY2jCRg3BNG99ACyknEtAoSw7nSU43ea-9YFFju7e6jz7fOqTDkesomqFkEUv_BS2iYfjkim05P1c9LAjwOg4Rj4pFnUXOqk1QXxCbfSNJk7XObze1wFmXPcb5oxq9CA4ECYkppUo42epmzRIYIL3IROr/s600/3%20-%20Sementeira%20%283%29.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/06/projetos-educacionais-ambientais.html'
        },
        {
            id: 2,
            title: 'Mc Dia Feliz 2025',
            description: 'Campanha de arrecadação de fundos para instituições sociais que atuam com saúde e educação de crianças e adolescentes',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5AhbLusdHiaTXVAmOs6XdP8F4O8T81znnWpxkvA1YAxrCPKU8mRGOhv6DCukNwRGZTN4n5aQTRc_EJNy9X_Fle761xL7kSqx3Wk47wa7-WQmeScQzTV0zOM9L6YebRcVxEraU_Ntk9yBomNQNV7gDFpfVPdVj3kEXIiTIktLMyz0jgHy5Weown0kKBn-Z/s600/7%20-%20Mac%20dia%20feliz%20004.JPG',
            link: 'https://lionsclubetatui.blogspot.com/2025/08/mc-dia-feliz-2025.html'
        },
        {
            id: 1,
            title: 'Fatec Games - 2025',
            description: '11ª Edição do FATEC games nas dependências da Faculdade com objetivo de promover o bem-estar através dos jogos de videogame',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjDeIu0TTjsnHoabTcIo4STTrNJO3CzK4GQpldjzK9yfXqAJhxrUoZkKFSXpIjp30dcU0x9_voR_gUtbJoGkGVsijFaTMfan-n5gWDv4aVXHBfA7no_T0-Yw7q_1xbEoeY3XRi4o7MtzaBeTByh6t6vS8XRRrqJYmthjtnDwmRdGAC2o-T6fLDKEoCFFxBQ/s600/2%20-%20ca8c9780-3ba4-4aa8-bf2b-0620fb8e15d8.jpg',
            link: 'https://lionsclubetatui.blogspot.com/2025/03/fatec-games-2025.html'
        }
    ]
};

// Função auxiliar para garantir que o array esteja sempre ordenado (caso alguém adicione no final)
function sortMomentsByRecent() {
    if (galleryData && galleryData.moments) {
        galleryData.moments.sort((a, b) => b.id - a.id);
    }
}

// Chamar a função para garantir ordenação
sortMomentsByRecent();