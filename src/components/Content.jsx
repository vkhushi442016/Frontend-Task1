import Carousel from 'react-bootstrap/Carousel';
import './content.css'

function DarkVariantExample() {
    return (
        <>
            <Carousel data-bs-theme="dark">
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="https://images-eu.ssl-images-amazon.com/images/G/31/sudipta/BAU/GW/22nd/Highres_Budget_store_hight_res._CB778890637_.jpg"
                        alt="First slide"
                    />
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="https://images-eu.ssl-images-amazon.com/images/G/31/img23/shrey/D341605365_PC_1_1500._CB778349334_.jpg"
                        alt="Second slide"
                    />
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Beauty/GW/Jupiter/leadup/38-1._CB777134738_.jpg"
                        alt="Third slide"
                    />
                </Carousel.Item>
            </Carousel>
            <div className='cards-div'>
                <div className='cards'>
                    <h5>Continue shopping deals</h5>
                    <img src="https://m.media-amazon.com/images/I/71b+XaCc8SL._AC_SY145_.jpg" alt="" />
                    <img src="https://m.media-amazon.com/images/I/61cwB-UmBQL._AC_SY145_.jpg" alt="" />
                    <img src="https://m.media-amazon.com/images/I/610ELrtuHEL._AC_SY145_.jpg" alt="" />
                    <img src="https://m.media-amazon.com/images/I/71sRBqqrOpL._AC_SY145_.jpg" alt="" />
                    <br /><br />
                    <h6>See more deals</h6>
                </div>
                <div className='cards'>
                    <h5>Revamp your home in style</h5>
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_furnishings_2._SY116_CB555624324_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_decor_1._SY116_CB555624324_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_storage_1._SY116_CB555624324_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_lighting_2._SY116_CB555624324_.jpg" alt="" />
                    <br /><br />
                    <h6>Explore all</h6>
                </div>
                <div className='cards'>
                    <h5>Appliances for your home Up to 55% off</h5>
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08345R1ZW._SY116_CB667322346_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B07G5J5FYP._SY116_CB667322346_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/186x116---wm._SY116_CB667322346_.jpg" alt="" />
                    <br /><br />
                    <h6>See more</h6>
                </div>
                <div className='cards'>
                    <h5>Starting ₹149 | Headphones</h5>
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_boAt_0.5x._SY116_CB553870684_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Boult_0.5x._SY116_CB553870684_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Noise_0.5x._SY116_CB553870684_.jpg" alt="" />
                    <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/MSO/PD3/PC_QuadCard_Zeb_0.5x_1._SY116_CB570220221_.jpg" alt="" />
                    <br /><br />
                    <h6>Explore all</h6>
                </div>
            </div>
            <div className='bike-div'>
                <h4>Starting ₹70,348 | From daily commutes to weekend thrills</h4>
                <Carousel data-bs-theme="dark">
                    <Carousel.Item>
                        <div className='d-flex'>
                        <img
                            className="d-block w-20"
                            src="https://m.media-amazon.com/images/I/71KC5MgV57L._AC_SY200_.jpg"
                            alt="First slide"
                        />
                        <img src="https://m.media-amazon.com/images/I/51eCFfeV9IL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/71RCJ8dgB-L._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/61ig8vHLU7L._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/716JVEokEQL._AC_SY200_.jpg" alt="" />
                        </div>
                    </Carousel.Item>
                    <Carousel.Item>
                        <div className='d-flex'>
                        <img
                            className="d-block w-20"
                            src="https://m.media-amazon.com/images/I/710t0V7tjuL._AC_SY200_.jpg"
                            alt="Second slide"
                        />
                        <img src="https://m.media-amazon.com/images/I/711g1waxWpL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/71sWj2oOFnL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/51zNfi2-HlL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/714iYWKtY3L._AC_SY200_.jpg" alt="" />
                        </div>
                    </Carousel.Item>
                    <Carousel.Item>
                        <div className='d-flex'>
                        <img
                            className="d-block w-20"
                            src="https://m.media-amazon.com/images/I/710t0V7tjuL._AC_SY200_.jpg"
                            alt="Second slide"
                        />
                        <img src="https://m.media-amazon.com/images/I/711g1waxWpL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/71sWj2oOFnL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/51zNfi2-HlL._AC_SY200_.jpg" alt="" />
                        <img src="https://m.media-amazon.com/images/I/714iYWKtY3L._AC_SY200_.jpg" alt="" />
                        </div>
                    </Carousel.Item>
                </Carousel>
            </div>
        </>
    );
}

export default DarkVariantExample;