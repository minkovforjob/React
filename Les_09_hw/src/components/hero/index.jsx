import { useState } from "react";

import apple_g from "../../assets/icons/apple_g.svg";
import apple_b from "../../assets/icons/apple_b.svg";
import google_g from "../../assets/icons/google_g.svg";
import google_b from "../../assets/icons/google_b.svg";
import net_X_g from "../../assets/icons/net_X_g.svg";
import net_X_b from "../../assets/icons/net_X_b.svg";

function Hero() {
    const [img1, setImg1] = useState(apple_g);
    const [img2, setImg2] = useState(google_g);
    const [img3, setImg3] = useState(net_X_g);
    return (
        <div className="heroCont">
            <h1>LIFE IS WASTED ON THE LIVING</h1>
            <p>Sign in with</p>
            <div className="iconsCont">
                <img src={img1} alt="" className="Logo1"
                    onMouseOver={() => setImg1(apple_b)}
                    onMouseOut={() => setImg1(apple_g)} />
                <img src={img2} alt="" className="Logo1"
                    onMouseOver={() => setImg2(google_b)}
                    onMouseOut={() => setImg2(google_g)} />
                <img src={img3} alt="" className="Logo1"
                    onMouseOver={() => setImg3(net_X_b)}
                    onMouseOut={() => setImg3(net_X_g)} />
            </div>
        </div>
    );
}
export default Hero;

