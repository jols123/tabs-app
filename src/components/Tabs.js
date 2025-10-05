import React, { useState } from 'react'
import "./Tabs.scss";

const Tabs = () => {
    const[tabIndex,settabIndex] = useState(1);
    const handleshowTab = (index)=>{
        settabIndex(index)
    }
  return (
    <section className='tabs-section --100vh --flex-center'>
        <div className='container'>
            <div className="tabs-heading --text-center">
                <h2 className="--line">More About us</h2>
                <p className="--text-sm">Click the Tab buttons to learn more.</p>
            </div>
            <div className='tabs --flex-start --bg-light'>
                <div className='tabs-title'>
                    <button className={tabIndex===1?"tab active-tab":"tab"} onClick={()=>handleshowTab(1)}>
                        Who we are
                    </button>
                    <button className={tabIndex===2?"tab active-tab":"tab"} onClick={()=>handleshowTab(2)}>
                        What we do 
                    </button>
                    <button className={tabIndex===3?"tab active-tab":"tab"} onClick={()=>handleshowTab(3)}>
                        get in touch
                    </button>
                </div>
                <div className='tabs-content'>
                    <article className={tabIndex===1 ? "content active-content" : "content"}>
                    <h4>Who We Are...</h4>
                     <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
                fugit numquam temporibus. Reiciendis quod rerum atque
                consequatur porro inventore voluptate harum blanditiis facilis
                veniam nesciunt voluptatum cumque, quo, a saepe?
                    </p>
                    </article>
                    <article className={tabIndex===2 ? "content active-content" : "content"}>
                    <h4>What We Do...</h4>
                    <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
                fugit numquam temporibus. Reiciendis quod rerum atque
                consequatur porro inventore voluptate harum blanditiis facilis
                veniam nesciunt voluptatum cumque, quo, a saepe?
                    </p>
                    </article>
                    <article className={tabIndex===3 ? "content active-content" : "content"}>
                    <h4>Get In Touch...</h4>
                    <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
                fugit numquam temporibus. Reiciendis quod rerum atque
                consequatur porro inventore voluptate harum blanditiis facilis
                veniam nesciunt voluptatum cumque, quo, a saepe?
                    </p>
                    </article>

                </div>
            </div>
        </div>
    </section>
  )
}

export default Tabs
