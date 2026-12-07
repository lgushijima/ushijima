# ushijima.com.br

SPA Vite + React publicada em [ushijima.com.br](https://ushijima.com.br/).

## Local

```bash
npm ci
npm run dev
```

## Deploy

O Git **não** envia arquivos para a SmarterASP. Um `git push` só atualiza o GitHub. Quem publica é o GitHub Actions em `.github/workflows/deploy.yml`.

No push para `main` (ou em **Actions → Deploy to SmarterASP → Run workflow**):

1. `npm ci` e `npm run build`
2. envia a pasta `dist` por **FTPS explícito** (AUTH TLS, porta 21) para `win1043.site4now.net`, pasta **`/ushijima/`**
3. tenta apagar `app_offline.htm` se o deploy Node da SmarterASP tiver deixado esse arquivo

### Secrets

No repositório **lgushijima/ushijima**: **Settings → Secrets and variables → Actions → Secrets** (não Variables).

| Secret | Valor |
| --- | --- |
| `FTP_USERNAME` | usuário FTP (`lgushijima-001`) |
| `FTP_PASSWORD` | senha atual do FTP |

Cada repositório tem os próprios secrets. Os do `tools-ushijima` não valem aqui.

### Host

- O Action publica só o `dist` (site estático). Não é o Git Node da SmarterASP.
- **Não use Deploy Now** do Node.js App na SmarterASP: esse fluxo cria `app_offline.htm` e o site cai com 503.
- O protocolo do Action é `ftps` (explícito). `ftps-legacy` é TLS implícito e falha com `wrong version number` na porta 21.
