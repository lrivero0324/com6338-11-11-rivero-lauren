const getPoemBtn = document.getElementById('get-poem')
const poemEl = document.getElementById('poem')
const poemURL = 'https://poetrydb.org/random,linecount/1;12/author,title,lines.json'

const getJSON = url => fetch(url).then(res => res.json())

const pipe = (...fns) => firstArg => fns.reduce((returnValue, fn) => fn(returnValue), firstArg)

const makeTag = tag => str => `<${tag}>${str}</${tag}>`

// complete this function
const makePoemHTML = poemData => {
  const poem = poemData[0]
  
  const makeH2 = makeTag('h2')
  const makeH3 = makeTag('h3')
  const makeEm = makeTag('em')
  const makeP = makeTag('p')
  
  const titleHTML = makeH2(poem.title)
  
  const authorHTML = pipe(
    str => `by ${str}`,
    makeEm,
    makeH3
  )(poem.author)
  
  const stanzas = poem.lines.reduce((acc, line) => {
    if (line === '') {
      acc.push([])
    } else {
      acc[acc.length - 1].push(line)
    }
    return acc
  }, [[]])
  
  const stanzaHTMLs = stanzas.map(stanza => {
    const linesWithBr = stanza.join('<br>')
    return makeP(linesWithBr)
  })
  
  return titleHTML + authorHTML + stanzaHTMLs.join('')
}

// attach a click event to #get-poem
getPoemBtn.onclick = async function() {
  // renders the HTML string returned by makePoemHTML to #poem
  poemEl.innerHTML = makePoemHTML(await getJSON(poemURL))
}
