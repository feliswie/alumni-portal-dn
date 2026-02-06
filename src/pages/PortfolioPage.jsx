import React from 'react'
import '../styles/PortfolioPage.css'

export default function PortfolioPage() {
  return (
    <div className="portfolio-page">
      <div id="ui-designs">
        <h1 id="uis-title">UI DESIGNS</h1>
        <div id='ms-design'>
          <div id='ms-title-cont'>
            <h2 className='ui-title'><a href="https://github.com/FaisalTamanoJr/MS-InventorySystem" alt="Master Siomai Inventory System" target="_blank">MASTER SIOMAI INVENTORY SYSTEM</a></h2>
          </div>
          
          <img src="/src/assets/portfolio-page/ms-1.png" alt="MS Desktop Layout" className="ms-desktop-img"/>
          <img src="/src/assets/portfolio-page/ms-2.png" alt="MS Phone Layout" className="ms-phone-img"/>
          <img src="/src/assets/portfolio-page/ms-3.png" alt="MS Description" className="ms-description-img"/>
        </div>
        <div id='cache-design'>
          <div id='cache-title-cont'>
            <h2 className='ui-title'><a href="https://github.com/feliswie/Cache" alt="Cache Online Library" target="_blank">CACHE ONLINE LIBRARY</a></h2>
          </div>

          <img src="/src/assets/portfolio-page/cache-1.png" alt="Cache Desktop Layout" className="cache-desktop-img"/>
          <img src="/src/assets/portfolio-page/cache-2.png" alt="Cache Description" className="cache-description-img"/>
        </div>
      </div>

      <div id="graphic-designs">
        <h1 id="graphics-title">GRAPHICS DESIGN</h1>
        <div id='so-designs'>
          <div id='so-title-cont'>
            <h2 className='g-title'>SCHOOL ORGANIZATIONS (2024)</h2>
          </div>

          <img src="/src/assets/portfolio-page/so-1.png" alt="Speaker Information 1" className="so-si1-img"/>
          <img src="/src/assets/portfolio-page/so-2.png" alt="Speaker Information 2" className="so-si2-img"/>
          <img src="/src/assets/portfolio-page/so-3.png" alt="DP Blast Design" className="so-dp-img"/>
          <div>
            <img src="/src/assets/portfolio-page/so-4.png" alt="SO Description" className="so-description-img"/>
          </div>
        </div>

        <div id='fc-designs'>
          <div id='fc-title-cont'>
            <h2 className='g-title'>FREELANCE COMMISSIONS (2021 - PRESENT)</h2>
          </div>

          <img src="/src/assets/portfolio-page/fc-1.png" alt="FC Images" className="fc-imgs"/>

          <div>
            <img src="/src/assets/portfolio-page/fc-2.png" alt="FC Description" className="fc-description-img"/>
          </div>
          
        </div>

        <div id='vw-designs'>
          <div id='vw-title-cont'>
            <h2 className='g-title'>VOLUNTEER WORK (2024 - PRESENT)</h2>
          </div>
          <img src="/src/assets/portfolio-page/vw-1.png" alt="Guide Book 1" className="vw-gb1-img"/>
          <img src="/src/assets/portfolio-page/vw-2.png" alt="Guide Book 2" className="vw-gb2-img"/>
          <img src="/src/assets/portfolio-page/vw-3.png" alt="VW 1 Description" className="vw-description-img"/>
          
          <img src="/src/assets/portfolio-page/vw-4.png" alt="IG Publications 1" className="vw-ig1-img"/>
          <img src="/src/assets/portfolio-page/vw-5.png" alt="IG Publications 2" className="vw-ig2-img"/>
          <img src="/src/assets/portfolio-page/vw-6.png" alt="VW 2 Description" className="vw-description-img"/>

        </div>
      </div>
    </div>
  );
}
