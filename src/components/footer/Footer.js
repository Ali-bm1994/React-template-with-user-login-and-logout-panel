import React from "react";
import "./Footer.css";
import { Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer>
      <Row>
        <Col>
          <h2>لورم ایپسوم متن ساختگی</h2>
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،
            و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای
          </p>
        </Col>
        <Col style={{textAlign : 'left'}}>
        <img src="https://cdn.zarinpal.com/badges/trustLogo/1.png" />
        </Col>
      </Row>
    </footer>
  );
}

export default Footer;
