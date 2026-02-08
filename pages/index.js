import Head from 'next/head'
import { useState, useEffect } from 'react'

const messages = {
  en: 'Congratulations, your account is now confirmed!',
  de: 'Herzlichen Glückwunsch, Ihr Konto ist jetzt bestätigt!',
  fr: 'Félicitations, votre compte est maintenant confirmé !',
  es: '¡Felicidades, tu cuenta ha sido confirmada!',
  it: 'Congratulazioni, il tuo account è ora confermato!',
  pt: 'Parabéns, a sua conta está agora confirmada!',
  nl: 'Gefeliciteerd, uw account is nu bevestigd!',
  pl: 'Gratulacje, Twoje konto zostało potwierdzone!',
  tr: 'Tebrikler, hesabınız artık onaylandı!',
  ru: 'Поздравляем, ваш аккаунт подтверждён!',
  ja: 'おめでとうございます。アカウントが確認されました！',
  zh: '恭喜，您的账户已确认！',
  ko: '축하합니다, 계정이 확인되었습니다!',
  ar: 'تهانينا، تم تأكيد حسابك!',
  sv: 'Grattis, ditt konto är nu bekräftat!',
  da: 'Tillykke, din konto er nu bekræftet!',
  no: 'Gratulerer, kontoen din er nå bekreftet!',
  fi: 'Onnittelut, tilisi on nyt vahvistettu!',
  cs: 'Gratulujeme, váš účet je nyní potvrzen!',
  uk: 'Вітаємо, ваш обліковий запис підтверджено!',
  hu: 'Gratulálunk, fiókja megerősítésre került!',
  ro: 'Felicitări, contul tău este acum confirmat!',
  el: 'Συγχαρητήρια, ο λογαριασμός σας επιβεβαιώθηκε!',
  he: '!מזל טוב, החשבון שלך אושר',
  th: 'ยินดีด้วย บัญชีของคุณได้รับการยืนยันแล้ว!',
}

function getMessage(lang) {
  if (messages[lang]) return messages[lang]
  const base = lang.split('-')[0]
  if (messages[base]) return messages[base]
  return messages.en
}

export default function Home() {
  const [message, setMessage] = useState(messages.en)

  useEffect(() => {
    const lang = navigator.language || navigator.userLanguage || 'en'
    setMessage(getMessage(lang))
  }, [])

  return (
    <div className="container">
      <Head>
        <title>Account Confirmed</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <h1 className="title">{message}</h1>
      </main>
    </div>
  )
}
