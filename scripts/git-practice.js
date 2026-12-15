const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
fs.mkdirSync(path.join(root, 'tmp'), { recursive: true });
const dir = fs.mkdtempSync(path.join(root, 'tmp', 'git-practice-'));
function git(...args) {
  return execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' }).trim();
}
function commit(message) {
  git('commit', '--allow-empty', '-m', message);
}
git('init', '-b', 'master');
git('config', 'user.name', 'Git Practice');
git('config', 'user.email', 'git-practice@example.invalid');
git('config', 'commit.gpgsign', 'false');
console.log('Initial history is empty.');
commit('first');
commit('second');
commit('third');
git('branch', 'dev');
commit('commit master');
git('checkout', 'dev');
commit('dev 1');
commit('dev 2');
commit('dev 3');
console.log(git('log', '--oneline'));
git('branch', 'newFeature');
git('merge', '--no-edit', 'master');
commit('dev after merge');
git('checkout', 'master');
commit('master after checkout');
console.log(git('log', '--all', '--graph', '--oneline', '--decorate'));
console.log('Practice repository: ' + dir);
