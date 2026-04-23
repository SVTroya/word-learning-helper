'use client'

import {useEffect, useState} from 'react'
import {useParams} from 'next/navigation'

type Word = { word: string, definitions: string[] }

/*async function Word({params}: { params: Promise<{ word: string }> }) {
  const {word} = await params*/
function Word() {
  const {word} = useParams()
  const [definitions, setDefinitions] = useState<string[] | undefined>([])

  useEffect(() => {
    setDefinitions(words.find(someWord => someWord.word === word)?.definitions)
  }, [word])

  const words: Word[] = [{
    word: 'Apple',
    definitions: ['The round fruit of a tree of the rose family, which typically has thin red or green skin and crisp flesh. Many varieties have been developed as dessert or cooking fruit or for making cider.',
      'The tree which bears apples.',
      'Short for Big Apple.']
  },
    {
      word: 'Banana',
      definitions: ['A low-growing plant that typically has a rosette of leaves and a slender green flower spike, widely growing as a weed in lawns.', 'A banana containing high levels of starch and little sugar, which is harvested green and widely used as a cooked vegetable in the tropics.', '\n' +
      'The plant that bears the plantain fruit.']
    },
    {
      word: 'Cucumber',
      definitions: ['A long, green-skinned fruit with watery flesh, usually eaten raw in salads or pickled.', 'The climbing plant of the gourd family that yields cucumbers, native to the Chinese Himalayan region. It is widely cultivated but very rare in the wild.']
    }]

  return (
    <section className='p-4'>
      <h1>
        {word}
      </h1>
      <ul className='mt-2'>
        {definitions?.map((definition, i) =>
          <li key={i}>
            <p>{i + 1}. {definition}</p>
          </li>)}
      </ul>
    </section>
  )
}

export default Word