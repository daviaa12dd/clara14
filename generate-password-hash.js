// Script para gerar hash da senha dos clientes
const bcrypt = require('bcryptjs');

const senha = process.argv[2];
if (!senha) {
  console.log('Uso: node generate-password-hash.js "sua-senha-aqui"');
  process.exit(1);
}

const hash = bcrypt.hashSync(senha, 10);
console.log('Hash da senha:', hash);
console.log('Adicione esta linha no Secrets:');
console.log(`CLIENT_LOGIN_PASSWORD_HASH=${hash}`);