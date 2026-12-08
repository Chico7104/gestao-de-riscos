// Sistema de Gestão e Classificação de Riscos — Olha AI

const NIVEIS = ["Nulo", "Baixo", "Moderado", "Alto", "Extremo"];
const CHAVE = "olhaai_riscos";

const exemplos = [
  { nome: "Falha no servidor principal", ativo: "Servidor de aplicação", descricao: "Queda de hardware ou do sistema operacional deixa o sistema fora do ar.", probabilidade: 2, impacto: 4,
    preventivas: "Monitoramento 24h, manutenção preventiva e servidor redundante.", contingencia: "Ativar o servidor reserva e restaurar o último backup." },
  { nome: "Vazamento de informações dos clientes", ativo: "Banco de dados de clientes", descricao: "Dados pessoais expostos por falha de acesso ou ataque.", probabilidade: 2, impacto: 4,
    preventivas: "Criptografia, controle de acesso por perfil e treinamento da equipe.", contingencia: "Isolar o sistema, avisar a ANPD e os titulares, trocar credenciais." },
  { nome: "Exclusão acidental de arquivos", ativo: "Servidor de arquivos", descricao: "Funcionário apaga pastas importantes por engano.", probabilidade: 3, impacto: 2,
    preventivas: "Backup diário, lixeira de rede e permissões só de leitura.", contingencia: "Restaurar os arquivos a partir do backup mais recente." },
  { nome: "Interrupção da conexão com a internet", ativo: "Link de internet", descricao: "Queda do provedor interrompe sistemas online.", probabilidade: 3, impacto: 3,
    preventivas: "Contratar segundo link de outra operadora.", contingencia: "Alternar para o link reserva ou roteador 4G." },
  { nome: "Infecção por software malicioso", ativo: "Estações de trabalho", descricao: "Malware ou ransomware entra por e-mail ou pendrive.", probabilidade: 3, impacto: 4,
    preventivas: "Antivírus atualizado, filtro de e-mail e bloqueio de USB.", contingencia: "Desconectar a máquina da rede, limpar ou formatar e restaurar backup." },
  { nome: "Acesso não autorizado ao banco de dados", ativo: "Banco de dados", descricao: "Alguém sem permissão acessa ou altera registros.", probabilidade: 1, impacto: 4,
    preventivas: "Senhas fortes, autenticação em dois fatores e registro de logs.", contingencia: "Bloquear o usuário, revisar logs e restaurar dados alterados." },
  { nome: "Ataque de ransomware", ativo: "Servidor de arquivos", descricao: "Arquivos são criptografados por criminosos que pedem resgate.", probabilidade: 2, impacto: 4,
    preventivas: "Backup offline (3-2-1), atualizações de segurança e treinamento contra phishing.", contingencia: "Isolar a rede, não pagar o resgate, restaurar do backup offline e registrar ocorrência." },
  { nome: "Phishing (e-mail falso)", ativo: "Contas de e-mail corporativo", descricao: "Funcionário clica em link falso e entrega sua senha.", probabilidade: 4, impacto: 3,
    preventivas: "Treinamento de conscientização, filtro anti-spam e autenticação em dois fatores.", contingencia: "Trocar a senha da conta, encerrar sessões abertas e verificar acessos suspeitos." },
  { nome: "Senhas fracas ou compartilhadas", ativo: "Contas de usuários", descricao: "Uso de senhas simples ou repetidas facilita invasões.", probabilidade: 3, impacto: 3,
    preventivas: "Política de senhas fortes, gerenciador de senhas e 2FA obrigatório.", contingencia: "Forçar troca de senhas e revisar acessos realizados." },
  { nome: "Queda de energia elétrica", ativo: "Data center / sala de servidores", descricao: "Falta de energia desliga servidores e equipamentos de rede.", probabilidade: 3, impacto: 3,
    preventivas: "Nobreak, gerador e manutenção da rede elétrica.", contingencia: "Ligar o gerador, desligar os servidores com segurança e religar após normalizar." },
  { nome: "Falha no backup", ativo: "Sistema de backup", descricao: "Backup não executa ou está corrompido e não pode ser restaurado.", probabilidade: 2, impacto: 4,
    preventivas: "Testes periódicos de restauração e alertas de falha do backup.", contingencia: "Executar backup manual imediato e recuperar a partir da cópia anterior válida." },
  { nome: "Ataque de negação de serviço (DDoS)", ativo: "Site e sistemas online", descricao: "Excesso de acessos falsos derruba o site.", probabilidade: 2, impacto: 3,
    preventivas: "Serviço anti-DDoS, CDN e firewall de aplicação (WAF).", contingencia: "Acionar o provedor, ativar a proteção e redirecionar o tráfego." },
  { nome: "Roubo ou perda de notebook", ativo: "Notebooks corporativos", descricao: "Equipamento com dados da empresa é perdido ou furtado.", probabilidade: 2, impacto: 3,
    preventivas: "Criptografia de disco, senha de login e localização remota.", contingencia: "Bloquear e apagar remotamente, trocar senhas e registrar boletim de ocorrência." },
  { nome: "Software desatualizado", ativo: "Sistemas e aplicações", descricao: "Falta de atualizações deixa falhas de segurança abertas.", probabilidade: 3, impacto: 3,
    preventivas: "Rotina de atualizações automáticas e inventário de software.", contingencia: "Aplicar a correção emergencial e verificar se houve exploração da falha." },
  { nome: "Erro humano na configuração", ativo: "Firewall / rede", descricao: "Configuração errada abre portas ou derruba serviços.", probabilidade: 3, impacto: 2,
    preventivas: "Revisão por duas pessoas, documentação e ambiente de testes.", contingencia: "Reverter para a última configuração salva." },
  { nome: "Funcionário mal-intencionado", ativo: "Dados internos da empresa", descricao: "Colaborador copia ou destrói informações de propósito.", probabilidade: 1, impacto: 4,
    preventivas: "Acesso mínimo necessário, logs de atividade e desligamento imediato de acessos.", contingencia: "Bloquear acessos, preservar evidências e acionar o jurídico." },
  { nome: "Incêndio ou alagamento", ativo: "Instalações físicas", descricao: "Desastre físico destrói equipamentos e documentos.", probabilidade: 1, impacto: 4,
    preventivas: "Extintores, detectores de fumaça e backup fora da empresa (nuvem).", contingencia: "Evacuar, acionar bombeiros e retomar operação em local alternativo com backup." },
  { nome: "Falha de fornecedor de nuvem", ativo: "Serviços em nuvem", descricao: "Provedor de nuvem fica indisponível.", probabilidade: 1, impacto: 3,
    preventivas: "Contrato com SLA, cópias em outra região ou outro provedor.", contingencia: "Migrar os serviços críticos para a região/provedor reserva." },
  { nome: "Engenharia social por telefone", ativo: "Atendimento / suporte", descricao: "Golpista se passa por cliente ou chefe para obter dados.", probabilidade: 3, impacto: 2,
    preventivas: "Procedimento de confirmação de identidade e treinamento.", contingencia: "Registrar o caso, alertar a equipe e trocar dados expostos." },
  { nome: "Uso de Wi-Fi público inseguro", ativo: "Dispositivos móveis", descricao: "Dados interceptados em redes Wi-Fi abertas.", probabilidade: 2, impacto: 2,
    preventivas: "Uso obrigatório de VPN e evitar redes abertas.", contingencia: "Trocar senhas usadas na rede e verificar o dispositivo." }
];

const ativosComuns = [
  "Servidor de aplicação", "Servidor de arquivos", "Banco de dados", "Banco de dados de clientes",
  "Estações de trabalho", "Notebooks corporativos", "Dispositivos móveis", "Link de internet",
  "Firewall / rede", "Roteadores e switches", "Site e sistemas online", "Serviços em nuvem",
  "Contas de e-mail corporativo", "Contas de usuários", "Sistema de backup", "Sistema ERP",
  "Data center / sala de servidores", "Instalações físicas", "Dados internos da empresa", "Atendimento / suporte"
];

// Preenche as listas de sugestões dos campos
exemplos.forEach((e) => {
  const o = document.createElement("option");
  o.value = e.nome;
  document.getElementById("listaProblemas").appendChild(o);
});
ativosComuns.forEach((a) => {
  const o = document.createElement("option");
  o.value = a;
  document.getElementById("listaAtivos").appendChild(o);
});

let riscos = carregar();
let indiceExemplo = 0;

const $ = (id) => document.getElementById(id);
const form = $("formRisco");

// ---------- Cálculo e classificação ----------
function classificar(pontos) {
  if (pontos === 0) return { nome: "Nulo", classe: "nivel-nulo", msg: "Risco nulo: não exige ação." };
  if (pontos <= 2) return { nome: "Baixo", classe: "nivel-baixo", msg: "Risco baixo: monitorar periodicamente." };
  if (pontos <= 4) return { nome: "Moderado", classe: "nivel-moderado", msg: "Risco moderado: planejar medidas de controle." };
  if (pontos <= 6) return { nome: "Alto", classe: "nivel-alto", msg: "Risco alto: agir com prioridade." };
  return { nome: "Crítico", classe: "nivel-critico", msg: "Risco crítico: ação imediata necessária!" };
}

function atualizarResultado() {
  const p = $("probabilidade").value;
  const i = $("impacto").value;
  const box = $("resultado");
  box.className = "resultado";
  if (p === "" || i === "") {
    box.textContent = "Selecione a probabilidade e o impacto para calcular o risco.";
    return;
  }
  const pontos = Number(p) + Number(i); // Pontuação = Probabilidade + Impacto
  const c = classificar(pontos);
  box.classList.add(c.classe);
  box.textContent = `Pontuação: ${NIVEIS[p]} (${p}) + ${NIVEIS[i]} (${i}) = ${pontos} → ${c.nome}. ${c.msg}`;
}

// ---------- Armazenamento ----------
function carregar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { return []; }
}
function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(riscos));
}

// ---------- Tela ----------
function esc(t) {
  const d = document.createElement("div");
  d.textContent = t;
  return d.innerHTML;
}

function renderizar() {
  const corpo = $("corpoTabela");
  corpo.innerHTML = "";

  riscos.forEach((r) => {
    const pontos = r.probabilidade + r.impacto;
    const c = classificar(pontos);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${esc(r.nome)}</strong><div class="desc">${esc(r.descricao)}</div></td>
      <td>${esc(r.ativo)}</td>
      <td class="num">${r.probabilidade}</td>
      <td class="num">${r.impacto}</td>
      <td class="num">${pontos}</td>
      <td><span class="selo ${c.classe}">${c.nome}</span></td>
      <td class="texto-longo">${esc(r.preventivas)}</td>
      <td class="texto-longo">${esc(r.contingencia)}</td>
      <td><button class="btn-excluir" data-id="${r.id}">Excluir</button></td>`;
    corpo.appendChild(tr);
  });

  $("vazio").classList.toggle("oculto", riscos.length > 0);

  const nivel = (r) => classificar(r.probabilidade + r.impacto).nome;
  $("cTotal").textContent = riscos.length;
  $("cAltos").textContent = riscos.filter((r) => nivel(r) === "Alto").length;
  $("cCriticos").textContent = riscos.filter((r) => nivel(r) === "Crítico").length;
}

function limpar() {
  form.reset();
  atualizarResultado();
  $("nome").focus();
}

// ---------- Eventos ----------
$("probabilidade").addEventListener("change", atualizarResultado);
$("impacto").addEventListener("change", atualizarResultado);
$("btnLimpar").addEventListener("click", limpar);

function preencher(e) {
  ["nome", "ativo", "descricao", "preventivas", "contingencia"].forEach((k) => ($(k).value = e[k]));
  $("probabilidade").value = e.probabilidade;
  $("impacto").value = e.impacto;
  atualizarResultado();
}

$("btnExemplo").addEventListener("click", () => {
  preencher(exemplos[indiceExemplo % exemplos.length]);
  indiceExemplo++;
});

// Ao escolher um problema comum na lista do campo "Nome do risco", preenche o resto
$("nome").addEventListener("input", () => {
  const e = exemplos.find((x) => x.nome === $("nome").value);
  if (e) preencher(e);
});

form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  riscos.push({
    id: Date.now(),
    nome: $("nome").value.trim(),
    ativo: $("ativo").value.trim(),
    descricao: $("descricao").value.trim(),
    probabilidade: Number($("probabilidade").value),
    impacto: Number($("impacto").value),
    preventivas: $("preventivas").value.trim(),
    contingencia: $("contingencia").value.trim()
  });
  salvar();
  renderizar();
  limpar();
});

$("corpoTabela").addEventListener("click", (ev) => {
  const btn = ev.target.closest(".btn-excluir");
  if (!btn) return;
  if (!confirm("Excluir este risco?")) return;
  riscos = riscos.filter((r) => r.id !== Number(btn.dataset.id));
  salvar();
  renderizar();
});

renderizar();
