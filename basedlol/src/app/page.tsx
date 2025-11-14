import Image from 'next/image'
import styles from './page.module.css'
import customs from './blog.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.description+' '+customs.nav}>
        <div>
          <h1 className={styles.code}>Mansi Ayer</h1>
        </div>
        <p>
          <input placeholder="Search"/>
        </p>
      </div>

      <div className={styles.center}>
        <div className={' '+customs.center}> 
            <div className={' '+customs.latestpost}> 
                <h1>Latest Post</h1>
                <h3>Why eggs are square</h3>
                <time>12 Aug, 2310</time>
                <p>Allow you to intercept a route and show it in the context of another route. You can use these when keeping the context for the current page is important. E.g. Seeing all ta.....</p>
            </div>
            <div className={customs.sidelinks}>
              <h3>Other Sites</h3>
              <p className={styles.card}>Lorem ipsum</p>
              <p className={styles.card}>Lorem dolor sit</p>
              <p className={styles.card}>Dolor</p>
              <p className={styles.card}>Lorem ipsum dolor sit amet</p>
            </div>
        </div>
      </div>



      <div className={styles.grid}>
        <p>Lorem ipsum</p>
        <p>Lorem dolor sit</p>
        <p>Dolor</p>
        <p>Lorem ipsum dolor sit amet</p>
      </div>
    </main>
  )
}