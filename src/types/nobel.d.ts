declare module '../../data/nobel-literature.json' {
  const value: {
    year: number; name: string; name_original: string; country: string; reason: string; db_id?: string
  }[]
  export default value
}
