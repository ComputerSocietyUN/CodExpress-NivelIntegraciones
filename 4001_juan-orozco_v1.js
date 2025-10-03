import fs from 'fs'
import path from 'path'

class LocalDB {
  constructor() {
    const dirName = path.dirname(new URL(import.meta.url).pathname)

    this.filePath = path.join(dirName, 'users.json')
    this.tempFilePath = path.join(dirName, 'users_temp.json')

    this.data = this.loadData()
  }

  loadData() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([]))
    }

    const data = fs.readFileSync(this.filePath, 'utf-8')
    return JSON.parse(data)
  }

  saveData() {
    fs.writeFileSync(this.tempFilePath, JSON.stringify(this.data))
    fs.renameSync(this.tempFilePath, this.filePath)
  }
}

function addUser() {
  const db = new LocalDB()

  const [id, name, email, role] = process.argv.slice(3).join(' ').split(',')

  if (!id || !name || !email || !role) {
    console.error('Faltan argumentos. Uso: node 4001_juan-orozco_v1.js ADD <id>,<nombre>,<email>,<rol>')
    return
  }

  if (db.data.find(user => user.id === id)) {
    console.error('El identificador ya existe. Intente con otro.')
    return
  }

  // Se pone esta restricción para evitar nombres muy largos en la tabla
  if (name.length >= 15) {
    console.error('El nombre no debe exceder los 15 caracteres.')
    return
  }

  if (db.data.find(user => user.email === email)) {
    console.error('El email ya existe. Intente con otro.')
    return
  }

  db.data.push({ id, name, email, role })
  db.saveData()
}

function getUser() {
  const db = new LocalDB()

  const id = process.argv[3]

  if (!id) {
    console.error('Faltan argumentos. Uso: node 4001_juan-orozco_v1.js GET <id>')
    return
  }

  const user = db.data.find(user => user.id === id)

  if (!user) {
    console.error('Usuario no encontrado.')
    return
  }

  const { id: uid, name, email, role } = user

  console.log(`\nID\t\tNombre\t\tEmail\t\t\tRol`)
  console.log(`${uid}\t${name}\t${email}\t${role}`)
}

function deleteUser() {
  const db = new LocalDB()

  const id = process.argv[3]

  if (!id) {
    console.error('Faltan argumentos. Uso: node 4001_juan-orozco_v1.js DEL <id>')
    return
  }

  const userIndex = db.data.findIndex(user => user.id === id)

  if (userIndex === -1) {
    console.error('Usuario no encontrado.')
    return
  }

  db.data = db.data.filter(user => user.id !== id)
  db.saveData()
}

function listUsers() {
  const db = new LocalDB()

  if (db.data.length === 0) {
    console.log('No hay usuarios registrados.')
    return
  }

  console.log(`\nID\t\tNombre\t\tEmail\t\t\tRol`)
  db.data.forEach(({ id, name, email, role }) => {
    console.log(`${id}\t${name}\t${email}\t${role}`)
  })
}

const commands = {
  add: addUser,
  get: getUser,
  del: deleteUser,
  list: listUsers
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (commands[command.toLowerCase()]) {
    commands[command]()
  } else {
    console.error('Comando no reconocido. Use ADD, GET, DEL o LIST.')
  }
}

main()