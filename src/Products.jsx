import { Menu } from './components/menu'
import s from './Products.module.css'
import praia from './praia.avif'

function Products(){
    return(
        <>
            <Menu/>
            <section className={s.wrapProducts}>

                <div className={s.card}>
                    <div className={s.wrapImg}>
                        <img className={s.imagem} src="{praia}" alt="foto de exemplo" />
                    </div>
                    <div className={s.wrapCardTexts}>
                        <h2 className={s.cardTitle}>TITULO</h2>
                        <p className={s.cardText}>BLA BLA BLA BLA BLA</p>
                    </div>
                </div>
                
            </section>
        </>
    )
}

export default Products