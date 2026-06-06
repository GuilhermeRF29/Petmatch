/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pet, UserProfile } from './types';

export const SPECIES_LABELS: Record<string, string> = {
  dog: '🐶 Cachorro',
  cat: '🐱 Gato',
  rabbit: '🐰 Coelho',
  bird: '🦜 Pássaro',
  hamster: '🐹 Hamster',
  guinea_pig: '🐹 Porquinho-da-Índia',
  turtle: '🐢 Tartaruga',
  ferret: '🦦 Furão',
  fish: '🐟 Peixe',
  chinchilla: '🐭 Chinchila',
  horse: '🐴 Cavalo',
  pig: '🐷 Porco'
};

export const INITIAL_PETS: Pet[] = [
  {
    id: 'pet_1',
    name: 'Pipoca',
    species: 'dog',
    breed: 'Beagle',
    age: '1 ano e 2 meses',
    ageGroup: 'young',
    size: 'medium',
    energy: 'high',
    temperament: ['Brincalhão', 'Carinhoso', 'Sociável', 'Curioso'],
    photoUrls: ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=600&auto=format&fit=crop',
    description: 'Pipoca é um beagle puro charme! Ama correr atrás de bolinhas, é super sociável com outros cachorros e adora receber carinho na barriga. Ideal para famílias ativas que gostam de passear no parque.',
    location: 'São Paulo - Pinheiros',
    protectorName: 'Associação Patas Amigas (Mariana)',
    protectorPhone: '(11) 98765-4321',
    socializedWith: ['Crianças', 'Outros Cães']
  },
  {
    id: 'pet_2',
    name: 'Bolinha',
    species: 'cat',
    breed: 'SRD (Vira-lata)',
    age: '4 meses',
    ageGroup: 'cub',
    size: 'small',
    energy: 'high',
    temperament: ['Curioso', 'Dócil', 'Ativo', 'Brincalhão'],
    photoUrls: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&auto=format&fit=crop',
    description: 'Bolinha é um gatinho resgatado super sapeca! Adora brincar com bolinhas de papel e subir em arranhadores. Já está vacinado com a primeira dose e pronto para levar alegria para seu lar.',
    location: 'Campinas - Cambuí',
    protectorName: 'Lar de Felinos (Carlos)',
    protectorPhone: '(19) 99123-4567',
    socializedWith: ['Crianças', 'Outros Cães', 'Gatos']
  },
  {
    id: 'pet_3',
    name: 'Luna',
    species: 'dog',
    breed: 'Golden Retriever',
    age: '3 meses',
    ageGroup: 'cub',
    size: 'large',
    energy: 'high',
    temperament: ['Dócil', 'Protetora', 'Sociável', 'Amigável'],
    photoUrls: ['https://images.unsplash.com/photo-1537151608828-ea2b117b6281?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b117b6281?q=80&w=600&auto=format&fit=crop',
    description: 'Luna é uma filhotona de Golden apaixonante. Muito brincalhona, aprende comandos rápido e ama água. Precisa de uma casa com quintal para gastar sua energia de filhote.',
    location: 'São Bernardo do Campo',
    protectorName: 'Resgate de Ouro (Helena)',
    protectorPhone: '(11) 97543-2109',
    socializedWith: ['Crianças', 'Outros Cães', 'Gatos']
  },
  {
    id: 'pet_4',
    name: 'Tobias',
    species: 'dog',
    breed: 'Pug',
    age: '5 anos',
    ageGroup: 'adult',
    size: 'small',
    energy: 'low',
    temperament: ['Calmo', 'Dócil', 'Preguiçoso', 'Companheiro'],
    photoUrls: ['https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=600&auto=format&fit=crop',
    description: 'Tobias é o companheiro de home office perfeito! Ele prefere tirar sonecas do seu lado a fazer longas caminhadas. É super tranquilo, quase não late e dorme roncando baixinho de um jeito fofo.',
    location: 'São Paulo - Jardim Paulista',
    protectorName: 'Protetora Independente (Cláudia)',
    protectorPhone: '(11) 96321-8765',
    socializedWith: ['Crianças', 'Gatos']
  },
  {
    id: 'pet_5',
    name: 'Mel',
    species: 'cat',
    breed: 'Siamês',
    age: '2 anos',
    ageGroup: 'adult',
    size: 'small',
    energy: 'medium',
    temperament: ['Cariosa', 'Vocal', 'Elegante', 'Independente'],
    photoUrls: ['https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=600&auto=format&fit=crop',
    description: 'Mel é uma siamesa conversadeira e muito apegada aos humanos. Ela ama subir no colo enquanto assiste TV e tem um ronrom bem alto. É sociável e se adapta muito bem a apartamentos.',
    location: 'Santo André - Centro',
    protectorName: 'Amor de Gato (Patrícia)',
    protectorPhone: '(11) 95544-3322',
    socializedWith: ['Crianças', 'Gatos']
  },
  {
    id: 'pet_6',
    name: 'Simba',
    species: 'dog',
    breed: 'SRD (Vira-lata)',
    age: '7 anos',
    ageGroup: 'senior',
    size: 'large',
    energy: 'low',
    temperament: ['Maduro', 'Calmo', 'Fiel', 'Protetor'],
    photoUrls: ['https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=600&auto=format&fit=crop',
    description: 'Simba é um cão de porte grande com coração de ouro. Passou a vida nas ruas e agora busca um lar quentinho para descansar e dar muito amor. Anda muito bem de coleira e ama cafuné na orelha.',
    location: 'Guarulhos - Macedo',
    protectorName: 'Amigo Não Se Compra (Roberto)',
    protectorPhone: '(11) 94433-2211',
    socializedWith: ['Outros Cães']
  },
  {
    id: 'pet_7',
    name: 'Ziggy',
    species: 'cat',
    breed: 'Persa',
    age: '3 anos',
    ageGroup: 'adult',
    size: 'medium',
    energy: 'low',
    temperament: ['Calmo', 'Tímido', 'Dócil', 'Tranquilo'],
    photoUrls: ['https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=600&auto=format&fit=crop',
    description: 'Ziggy parece uma nuvem de pelos! Ele é um pouco tímido no começo, mas depois que ganha confiança fica extremamente dócil. Gosta de ambientes silenciosos e de escovação diária na pelagem.',
    location: 'São Paulo - Moema',
    protectorName: 'Clube dos Persas (Eliana)',
    protectorPhone: '(11) 93322-1100',
    socializedWith: ['Crianças']
  },
  {
    id: 'pet_8',
    name: 'Fred',
    species: 'dog',
    breed: 'Border Collie',
    age: '1 ano',
    ageGroup: 'young',
    size: 'medium',
    energy: 'high',
    temperament: ['Super Inteligente', 'Ativo', 'Curioso', 'Focado'],
    photoUrls: ['https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?q=80&w=600&auto=format&fit=crop',
    description: 'Fred é incrivelmente inteligente e aprende comandos em minutos. Ele precisa de estímulo mental além de exercícios diários. Excelente para praticantes de esportes como corrida e agility.',
    location: 'São José dos Campos',
    protectorName: 'Adote Cães Ativos (Vanessa)',
    protectorPhone: '(12) 98111-2233',
    socializedWith: ['Outros Cães']
  },
  {
    id: 'pet_9',
    name: 'Thor', species: 'dog', breed: 'Rottweiler', color: 'Preto e Canela',
    age: '2 anos', ageGroup: 'adult', size: 'large', energy: 'high', temperament: ['Protetor', 'Leal', 'Ativo'],
    photoUrls: ['https://images.unsplash.com/photo-1567752881298-894bb81f58ac?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1567752881298-894bb81f58ac?q=80&w=600&auto=format&fit=crop',
    description: 'Thor é um cão formidável, leal e muito inteligente. Ideal para guarda e companhia.', location: 'São Paulo - Interlagos',
    protectorName: 'Cães Fortes (João)', protectorPhone: '(11) 91111-2222', socializedWith: []
  },
  {
    id: 'pet_10',
    name: 'Mia', species: 'cat', breed: 'Angorá', color: 'Branco',
    age: '1 ano', ageGroup: 'young', size: 'small', energy: 'medium', temperament: ['Carinhosa', 'Dócil'],
    photoUrls: ['https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=600&auto=format&fit=crop',
    description: 'Mia é a gata perfeita para apartamento. Adora brincar com cordinhas e dorme no pé da cama.', location: 'Osasco - Centro',
    protectorName: 'Ajuda Gatos (Renata)', protectorPhone: '(11) 92222-3333', socializedWith: ['Crianças', 'Gatos']
  },
  {
    id: 'pet_11',
    name: 'Bidu', species: 'dog', breed: 'Schnauzer', color: 'Sal e Pimenta',
    age: '4 anos', ageGroup: 'adult', size: 'medium', energy: 'medium', temperament: ['Atento', 'Amigável'],
    photoUrls: ['https://images.unsplash.com/photo-1589924691995-400dc9ceb771?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ceb771?q=80&w=600&auto=format&fit=crop',
    description: 'Bidu é animado mas já passou da fase filhote. Adora passeios matinais e convive bem em espaços médios.', location: 'Santo André',
    protectorName: 'Resgate Amigo', protectorPhone: '(11) 93333-4444', socializedWith: ['Outros Cães', 'Crianças']
  },
  {
    id: 'pet_12',
    name: 'Rex', species: 'dog', breed: 'Pastor Alemão', color: 'Capa Preta',
    age: '3 anos', ageGroup: 'adult', size: 'large', energy: 'high', temperament: ['Protetor', 'Leal', 'Inteligente'],
    photoUrls: ['https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?q=80&w=600&auto=format&fit=crop',
    description: 'Rex é um cão destemido e extremamente leal à sua família.', location: 'Guarulhos',
    protectorName: 'Santuário dos Cães', protectorPhone: '(11) 94444-5555', socializedWith: ['Crianças']
  },
  {
    id: 'pet_13',
    name: 'Nina', species: 'cat', breed: 'SRD', color: 'Rajada',
    age: '6 meses', ageGroup: 'cub', size: 'small', energy: 'high', temperament: ['Curiosa', 'Brincalhona'],
    photoUrls: ['https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=600&auto=format&fit=crop',
    description: 'Nina é uma bolinha de energia, adora caçar mosquitos e subir na cortina.', location: 'Barueri',
    protectorName: 'Gatil Nova Esperança', protectorPhone: '(11) 95555-6666', socializedWith: ['Gatos']
  },
  {
    id: 'pet_14',
    name: 'Max', species: 'dog', breed: 'Husky Siberiano', color: 'Preto e Branco',
    age: '1.5 anos', ageGroup: 'young', size: 'large', energy: 'high', temperament: ['Independente', 'Vocal'],
    photoUrls: ['https://images.unsplash.com/photo-1531804055935-76f44d7c3621?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1531804055935-76f44d7c3621?q=80&w=600&auto=format&fit=crop',
    description: 'Max adora conversar! Precisa de bastante espaço para gastar energia e ama temperaturas frias.', location: 'São Bernardo',
    protectorName: 'Canil do Frio', protectorPhone: '(11) 96666-7777', socializedWith: ['Outros Cães']
  },
  {
    id: 'pet_15',
    name: 'Lola', species: 'dog', breed: 'Buldogue Francês', color: 'Fulvo',
    age: '2 anos', ageGroup: 'adult', size: 'small', energy: 'low', temperament: ['Companheira', 'Calma'],
    photoUrls: ['https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=600&auto=format&fit=crop',
    description: 'Lola ama ficar no sofá assistindo série. Seu esporte favorito é dormir roncando.', location: 'São Paulo - Jardins',
    protectorName: 'Projeto Focinhos', protectorPhone: '(11) 97777-8888', socializedWith: ['Crianças', 'Gatos']
  },
  {
    id: 'pet_16',
    name: 'Garfield', species: 'cat', breed: 'SRD', color: 'Laranja',
    age: '5 anos', ageGroup: 'adult', size: 'large', energy: 'low', temperament: ['Preguiçoso', 'Guloso'],
    photoUrls: ['https://images.unsplash.com/photo-1574158622643-69d34d72650a?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1574158622643-69d34d72650a?q=80&w=600&auto=format&fit=crop',
    description: 'Garfield ama comer e dormir. Não é fã de agitação e prefere lugares calmos e frescos.', location: 'Bauru',
    protectorName: 'Adote um Laranjinha', protectorPhone: '(14) 98888-9999', socializedWith: []
  },
  {
    id: 'pet_17',
    name: 'Zoe', species: 'dog', breed: 'Labrador', color: 'Amarelo',
    age: '6 meses', ageGroup: 'cub', size: 'large', energy: 'high', temperament: ['Brincalhona', 'Amorosa'],
    photoUrls: ['https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=600&auto=format&fit=crop',
    description: 'Zoe é pura alegria! Precisa de muito espaço e paciência para seus momentos de destruição fofa.', location: 'Campinas',
    protectorName: 'Lar dos Labs', protectorPhone: '(19) 99999-0000', socializedWith: ['Crianças', 'Outros Cães']
  },
  {
    id: 'pet_18',
    name: 'Chico', species: 'dog', breed: 'Dachshund (Salsicha)', color: 'Marrom',
    age: '3 anos', ageGroup: 'adult', size: 'small', energy: 'medium', temperament: ['Curioso', 'Protetor'],
    photoUrls: ['https://images.unsplash.com/photo-1612222869049-d8ec83637a3c?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1612222869049-d8ec83637a3c?q=80&w=600&auto=format&fit=crop',
    description: 'Chico é baixinho mas se acha um cão de guarda enorme. É um excelente companheiro para caminhadas.', location: 'Franca',
    protectorName: 'Salsichas Amor', protectorPhone: '(16) 91111-3333', socializedWith: ['Outros Cães']
  },
  {
    id: 'pet_19',
    name: 'Fumaça', species: 'cat', breed: 'British Shorthair', color: 'Cinza',
    age: '2 anos', ageGroup: 'adult', size: 'medium', energy: 'low', temperament: ['Calmo', 'Dócil'],
    photoUrls: ['https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=600&auto=format&fit=crop',
    description: 'Fumaça é como um ursinho de pelúcia, muito fofinho e independente.', location: 'Ribeirão Preto',
    protectorName: 'Gatos do Interior', protectorPhone: '(16) 92222-4444', socializedWith: ['Crianças']
  },
  {
    id: 'pet_20',
    name: 'Bob', species: 'dog', breed: 'Boxer', color: 'Tigrado',
    age: '4 anos', ageGroup: 'adult', size: 'large', energy: 'high', temperament: ['Brincalhão', 'Protetor', 'Leal'],
    photoUrls: ['https://images.unsplash.com/photo-1549467610-8b17b6dc1839?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1549467610-8b17b6dc1839?q=80&w=600&auto=format&fit=crop',
    description: 'Bob às vezes não sabe o próprio tamanho, ama deitar no colo de surpresa.', location: 'São José do Rio Preto',
    protectorName: 'Boxer Resgate', protectorPhone: '(17) 93333-5555', socializedWith: ['Crianças']
  },
  {
    id: 'pet_21',
    name: 'Pandora', species: 'cat', breed: 'SRD', color: 'Preto (Pantera)',
    age: '1 ano e 5 meses', ageGroup: 'young', size: 'small', energy: 'high', temperament: ['Curiosa', 'Ativa'],
    photoUrls: ['https://images.unsplash.com/photo-1529688005893-61fc0f8fa269?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1529688005893-61fc0f8fa269?q=80&w=600&auto=format&fit=crop',
    description: 'Pandora tem energia sobrando. Fica correndo de cômodo em cômodo pela madrugada.', location: 'Sorocaba',
    protectorName: 'Adote uma Panterinha', protectorPhone: '(15) 94444-6666', socializedWith: ['Gatos']
  },
  {
    id: 'pet_22',
    name: 'Belinha', species: 'dog', breed: 'Poodle Minitaure', color: 'Branco',
    age: '8 anos', ageGroup: 'senior', size: 'small', energy: 'low', temperament: ['Carinhosa', 'Calma'],
    photoUrls: ['https://images.unsplash.com/photo-1620601569032-429cc38ef877?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1620601569032-429cc38ef877?q=80&w=600&auto=format&fit=crop',
    description: 'Belinha já é vovó e ama o calor do sol da tarde na sacada.', location: 'Jundiaí',
    protectorName: 'Melhor Idade Pets', protectorPhone: '(11) 95555-7777', socializedWith: ['Gatos', 'Outros Cães']
  },
  {
    id: 'pet_23',
    name: 'Tequila', species: 'dog', breed: 'Chihuahua', color: 'Caramelo',
    age: '3 anos', ageGroup: 'adult', size: 'small', energy: 'high', temperament: ['Alerta', 'Vocal'],
    photoUrls: ['https://images.unsplash.com/photo-1589139268307-e54457e51c86?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1589139268307-e54457e51c86?q=80&w=600&auto=format&fit=crop',
    description: 'Tequila é pequeno no tamanho mas enorme na atitude. Não gosta muito de estranhos de cara.', location: 'Suzano',
    protectorName: 'Amparo Animal', protectorPhone: '(11) 96666-8888', socializedWith: []
  },
  {
    id: 'pet_24',
    name: 'Sushi', species: 'cat', breed: 'Scottish Fold', color: 'Branco e Cinza',
    age: '4 anos', ageGroup: 'adult', size: 'medium', energy: 'low', temperament: ['Dócil', 'Quieto'],
    photoUrls: ['https://images.unsplash.com/photo-1563200925-8e2bcedb8830?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1563200925-8e2bcedb8830?q=80&w=600&auto=format&fit=crop',
    description: 'Sushi tem dobrinhas nas orelhas e um charme irresistível. Muito quieto e sereno.', location: 'Mogi das Cruzes',
    protectorName: 'Felinos Felizes', protectorPhone: '(11) 97777-9999', socializedWith: ['Crianças']
  },
  {
    id: 'pet_25',
    name: 'Spike', species: 'dog', breed: 'Buldogue Inglês', color: 'Branco e Marrom',
    age: '5 anos', ageGroup: 'adult', size: 'medium', energy: 'low', temperament: ['Preguiçoso', 'Protetor'],
    photoUrls: ['https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=600&auto=format&fit=crop',
    description: 'Spike é um gentleman. Caminha devagar, adora sombra e petiscos.', location: 'Santos',
    protectorName: 'Cães de Praia', protectorPhone: '(13) 98888-0000', socializedWith: ['Crianças']
  },
  {
    id: 'pet_26',
    name: 'Amora', species: 'dog', breed: 'Basset Hound', color: 'Tricolor',
    age: '2 anos', ageGroup: 'adult', size: 'medium', energy: 'low', temperament: ['Calma', 'Fiel'],
    photoUrls: ['https://images.unsplash.com/photo-1583511666407-5f06533f2113?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1583511666407-5f06533f2113?q=80&w=600&auto=format&fit=crop',
    description: 'Amora tem orelhas enormes e um olhar carente que conquista todos. Não dispensa um cafuné.', location: 'Praia Grande',
    protectorName: 'Lar Orelhudo', protectorPhone: '(13) 91111-5555', socializedWith: ['Outros Cães']
  },
  {
    id: 'pet_27',
    name: 'Simão', species: 'cat', breed: 'SRD', color: 'Preto e Branco (Frajola)',
    age: '3 anos', ageGroup: 'adult', size: 'medium', energy: 'medium', temperament: ['Independente', 'Carinhoso'],
    photoUrls: ['https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?q=80&w=600&auto=format&fit=crop',
    description: 'Simão parece estar de terno! Adora passear pela casa de noite.', location: 'Campinas - Centro',
    protectorName: 'Miau Acolhe', protectorPhone: '(19) 92222-6666', socializedWith: ['Gatos']
  },
  {
    id: 'pet_28',
    name: 'Koda', species: 'dog', breed: 'Akita', color: 'Ruivo',
    age: '1 ano', ageGroup: 'young', size: 'large', energy: 'medium', temperament: ['Protetor', 'Independente'],
    photoUrls: ['https://images.unsplash.com/photo-1599557434151-50e82c58ecb1?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1599557434151-50e82c58ecb1?q=80&w=600&auto=format&fit=crop',
    description: 'Koda é nobre e de poucos amigos se não for socializado desde já.', location: 'São Paulo - Tatuapé',
    protectorName: 'Cães de Raça Solidários', protectorPhone: '(11) 93333-7777', socializedWith: []
  },
  {
    id: 'pet_29',
    name: 'Floquinho', species: 'dog', breed: 'Maltês', color: 'Branco',
    age: '7 meses', ageGroup: 'cub', size: 'small', energy: 'high', temperament: ['Alerta', 'Carinhoso'],
    photoUrls: ['https://images.unsplash.com/photo-1597404285161-ebd712cc6b5c?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1597404285161-ebd712cc6b5c?q=80&w=600&auto=format&fit=crop',
    description: 'Floquinho não para quieto! Pelagem fofinha, parece um chumaço de algodão saltitante.', location: 'São Caetano',
    protectorName: 'Patas e Focinhos ABC', protectorPhone: '(11) 94444-8888', socializedWith: ['Crianças']
  },
  {
    id: 'pet_30',
    name: 'Muffin', species: 'cat', breed: 'Maine Coon', color: 'Tigrado',
    age: '2 anos e meio', ageGroup: 'adult', size: 'large', energy: 'low', temperament: ['Dócil', 'Tranquilo'],
    photoUrls: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=600&auto=format&fit=crop',
    description: 'O Muffin é gigante mas pensa que é colo. Super peludo, parece um leãozinho de apartamento.', location: 'Atibaia',
    protectorName: 'Gatocão Atibaia', protectorPhone: '(11) 95555-9999', socializedWith: ['Gatos', 'Outros Cães']
  },
  {
    id: 'pet_31',
    name: 'Valentina', species: 'dog', breed: 'Pug', color: 'Abricó',
    age: '6 anos', ageGroup: 'adult', size: 'small', energy: 'low', temperament: ['Calma', 'Fiel'],
    photoUrls: ['https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=600&auto=format&fit=crop',
    description: 'Valentina adora sentar ao lado enquanto você trabalha e te dar mordidinhas amorosas na mão.', location: 'São Paulo - Vila Mariana',
    protectorName: 'Vila Pet', protectorPhone: '(11) 96666-0000', socializedWith: ['Crianças']
  },
  {
    id: 'pet_32',
    name: 'Pingo', species: 'dog', breed: 'Cocker Spaniel', color: 'Dourado',
    age: '9 meses', ageGroup: 'cub', size: 'medium', energy: 'high', temperament: ['Brincalhão', 'Carinhoso'],
    photoUrls: ['https://images.unsplash.com/photo-1598133894008-61f4fbc8732c?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1598133894008-61f4fbc8732c?q=80&w=600&auto=format&fit=crop',
    description: 'Pingo é dócil, chorão e ama buscar bolinhas (mas nem sempre traz de volta).', location: 'São Paulo - Lapa',
    protectorName: 'Abrigo Lapa', protectorPhone: '(11) 97777-1111', socializedWith: ['Crianças', 'Outros Cães', 'Gatos']
  },
  {
    id: 'pet_33',
    name: 'Jujuba', species: 'cat', breed: 'Ragdoll', color: 'Branco e Cinza Claro',
    age: '1 ano', ageGroup: 'young', size: 'medium', energy: 'low', temperament: ['Dócil', 'Tranquila'],
    photoUrls: ['https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?q=80&w=600&auto=format&fit=crop'],
    photoUrl: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?q=80&w=600&auto=format&fit=crop',
    description: 'Jujuba literalemente derrete no colo quando a gente pega! Por isso o nome dessa raça.', location: 'Indaiatuba',
    protectorName: 'Gatinhos Felizes', protectorPhone: '(19) 98888-2222', socializedWith: ['Crianças', 'Gatos']
  }
];

export const SUGGESTED_TEMPERAMENTS = [
  'Brincalhão',
  'Carinhoso',
  'Dócil',
  'Ativo',
  'Calmo',
  'Perspicaz',
  'Protetor',
  'Curioso',
  'Independente',
  'Sociável',
  'Inteligente',
  'Tranquilo'
];

/**
 * Calculates a matching percentage (0 to 100) between a user profile and a pet
 */
export function calculateMatchScore(user: UserProfile, pet: Pet): { score: number; reasons: string[]; dangerWarning?: string } {
  let score = 50; // Base score
  const reasons: string[] = [];
  let dangerWarning: string | undefined;

  // 1. Species Preferences
  if (user.preferredSpecies !== 'all') {
    if (user.preferredSpecies !== pet.species) {
      // Direct dealbreaker for sorting, returning low score
      return { score: 10, reasons: ['Não ideal sob a preferência de espécie.'] };
    } else {
      score += 10;
      reasons.push(`Você está procurando especificamente por ${SPECIES_LABELS[pet.species] || pet.species}.`);
    }
  } else {
    score += 5;
  }

  // 2. Size Preferences
  if (user.preferredSize.includes(pet.size)) {
    score += 15;
    const sizeMap: Record<string, string> = { small: 'pequeno', medium: 'médio', large: 'grande' };
    reasons.push(`O porte ${sizeMap[pet.size]} combina com o seu espaço preferido.`);
  } else {
    score -= 10;
  }

  // 3. Age Preferences
  if (user.preferredAge.includes(pet.ageGroup)) {
    score += 15;
    const ageMap: Record<string, string> = { cub: 'filhote', young: 'jovem', adult: 'adulto', senior: 'idoso' };
    reasons.push(`Você prefere animais na idade ${ageMap[pet.ageGroup]} e o ${pet.name} se encaixa.`);
  }

  // 4. Energy vs Active Level
  if (user.activeLevel === pet.energy) {
    score += 15;
    reasons.push('Seu nível de atividade bate perfeitamente com a energia dele!');
  } else if (
    (user.activeLevel === 'high' && pet.energy === 'medium') ||
    (user.activeLevel === 'medium' && pet.energy === 'low') ||
    (user.activeLevel === 'low' && pet.energy === 'medium')
  ) {
    score += 8;
    reasons.push('O ritmo de energia de vocês é bastante compatível.');
  } else {
    score -= 10;
    if (user.activeLevel === 'low' && pet.energy === 'high') {
      reasons.push('Atenção: Ele é muito ativo e você prefere uma rotina mais tranquila.');
    } else if (user.activeLevel === 'high' && pet.energy === 'low') {
      reasons.push('Ele prefere calmaria, ideal para relaxar após suas atividades.');
    }
  }

  // 5. Children Check
  if (user.hasChildren) {
    if (pet.socializedWith.includes('Crianças')) {
      score += 15;
      reasons.push('Super sociável com crianças! Ideal para sua família.');
    } else {
      score -= 25;
      dangerWarning = 'Não recomendado para lares com crianças pequenas: ele necessita socialização.';
      reasons.push('Pode não se dar bem com crianças pequenas.');
    }
  }

  // 6. Other Pets Check
  if (user.hasOtherPets) {
    const socialKey = pet.species === 'dog' ? 'Outros Cães' : 'Gatos';
    if (pet.socializedWith.includes(socialKey)) {
      score += 15;
      reasons.push(`Socializa bem com outros ${pet.species === 'dog' ? 'cães' : 'gatos'}.`);
    } else {
      score -= 15;
      reasons.push(`Pode precisar de paciência na adaptação com outros pets.`);
    }
  }

  // 7. Residence check
  if (user.residenceType === 'apartment') {
    if (!user.hasYard && pet.size === 'large') {
      score -= 15;
      reasons.push('Porte grande em apartamento sem quintal pode exigir passeios frequentes.');
    } else if (pet.size === 'small' || pet.size === 'medium') {
      score += 10;
      reasons.push('Porte ideal para apartamento.');
    }
  } else {
    // House
    if (user.hasYard) {
      score += 10;
      reasons.push('Sua casa com quintal é perfeita para ele correr à vontade.');
    }
  }

  // Keep in bound 0-100
  const finalScore = Math.max(15, Math.min(100, score));

  return {
    score: finalScore,
    reasons: reasons.slice(0, 3), // return top 3 reasons
    dangerWarning
  };
}
