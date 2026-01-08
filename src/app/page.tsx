"use client"
import { useState, useEffect } from "react"
import styles from "./page.module.css";

export default function Home() {
  const maxAds = 3

  const [adCount, setAdCount] = useState(0)
  const [open, setOpen] = useState(false)

  const showAd = () => {
    if (adCount < maxAds) {
      setAdCount(adCount + 1)
    }
  }

  useEffect(() => {
    setTimeout(() => {
      setOpen(true)
    }, 8 * 1000)
  }, [])

  const onSubmit = () => {
    window.location.href = "/success"
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {
          Array.from({ length: adCount }).map((_, index) => (
            <div key={index} className={styles.ad}>
              <h2>please disable your ad blocker</h2>
              <h3>[Enter advertisement language here]</h3>
              <img src="/minecraft.gif" width="1000" height="50" alt="Minecraft" />
              <img src="/broken.gif" width="24" height="24" alt="Close" />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <button type="button">
              Button
                {"</button>"}
              </button>
            </div>
          ))
        }
        <h1>Sign up</h1>
        <form target="/success" onSubmit={onSubmit}>
          { open && (
            <div className={styles.modal}>
              <h1>We use cookies</h1>
              <h2>[Enter language here]</h2>
              <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</h3>
              <button className={styles.close} type="reset" onClick={() => setOpen(false)}>x</button>
            </div>
          )}
          <button type="button" onClick={onSubmit}>Sumbit</button>
          <br />
          <br />
          <br />
          <br />
          <br />
          <label>
            First Name
            <input type="text" required onMouseOver={showAd} />
            <sub>Must not be empty</sub>
          </label>

          <label>
            Last Name
            <input type="text" required onMouseOver={showAd} />
            <sub>Must not be empty</sub>
          </label>

          <label>
            Email Address
            <input type="search" required onMouseOver={showAd} />
            <sub>
              {"                                                                               │  --background: #fafafa;   export default function Home() {                                               │  --foreground: #fff;       return (                                                                     │                                 <div className={styles.page}>                                              │  --text-primary: #000;                      <main className={styles.main}>                                           │  --text-secondary: #666;              <h1>Sign up</h1>                                                       │                                      <form>                                                                 │  --button-primary-hover: #383838;   <button type='submit'>Sumbit</button>                                │  --button-secondary-hover: #f2f2f2;   <br />                                                               │  --button-secondary-border: #ebebeb;   <br />                                                               │                          <br />                                                               │  min-height: 100vh;   <br />                                                               │  font-family: var(--font-geist-sans);   <br />                                                               │  background-color: var(--background);   <label>                                                              │  min-width: 110%;   First Name                                                         │  height: 5000px;   <input type='text' />                                              │}         <sub>Must not be empty</sub>                                       │          </label>                                                             │.main h1 {   │  text-align: center;   <label>                                                              │  margin-top: 32px;                                                            Last Name                                                          │  color: yellow;                                <input type='text' />                                              │}                                               <sub>Must not be empty</sub>                                       │                                                                               </l                                                                             ~"}
            </sub>
          </label>
          <button type="reset">Start Over</button>
        </form>
      </main>
    </div>
  );
}
