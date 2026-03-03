type Person = {
  readonly id: number,
  readonly name: string,
  birth_year: number,
  death_year?: number,
  biography: string,
  image: string
}

type Actress = Person & {
  most_famous_movie: [string, string, string]
  awards: string,
  nationality:
  "American"
  | "British"
  | "Australian"
  | "Israeli-American"
  | "South African"
  | "French"
  | "Indian"
  | "Israeli"
  | "Spanish"
  | "South Korean"
  | "Chinese";
}

const API_URL = "http://localhost:3333/actresses"

function isActress(dati: unknown): dati is Actress {
  return (
    typeof dati === 'object' &&
    dati !== null &&
    'id' in dati &&
    typeof dati.id === 'number' &&
    'name' in dati &&
    typeof dati.name === 'string' &&
    'birth_year' in dati &&
    typeof dati.birth_year === 'number' &&
    'birth_death' in dati &&
    typeof dati.birth_death === 'number' &&
    'biography' in dati &&
    typeof dati.biography === 'string' &&
    'image' in dati &&
    typeof dati.image === 'string' &&
    'most_famous_movie' in dati &&
    dati.most_famous_movie instanceof Array &&
    'awards' in dati &&
    typeof dati.awards === 'string' &&
    'nationality' in dati &&
    typeof dati.nationality === 'string'
  )
}

async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`${API_URL}/${id}`)
    if (!response.ok) {
      throw new Error(`Errore http ${response.status}: ${response.statusText}`);
    }
    const dati: unknown = await response.json()
    if (!isActress(dati)) {
      throw new Error("formato dati non valido");
    }
    return dati as Actress
  } catch (error) {
    console.error('errore durante il recupero dell\'attrice');
    return null
  }
}

async function getAllActresses(): Promise<Actress[]> {
  try {
    const response = await fetch(`${API_URL}`)
    if (!response.ok) {
      throw new Error(`Errore http ${response.status}: ${response.statusText}`);
    }
    const dati: unknown = await response.json()
    if (!(dati instanceof Array)) {
      throw new Error('Non è un array')
    }
    const attriciValide = dati.filter(isActress)
    return attriciValide
  } catch (error) {
    console.error('errore durante il recupero delle attrici');
    return []
  }
}

async function getActresses(ids: number[]): Promise<(Actress | null)[]> {
  try {
    const promises = ids.map(id => getActress(id))
    return await Promise.all(promises)
  } catch (error) {
    console.error('errore durante il recupero delle attrici');
    return []
  }
}
