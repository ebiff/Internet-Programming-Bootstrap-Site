import Col from "react-bootstrap/Col";
import ExamplePopover from "@/components/ExamplePopover";
import ExampleOffcanvas from "./ExampleOffcanvas";

const ExampleComponents: React.FC = () => {
  return (
    <>
      <Col lg={8} className="px-0">
        <p className="fs-4">
          Thank you for visiting my first BootStrap Website! 
        </p>
      </Col>

      <p className="fs-5">
        Here is an picture of a cat playing piano: 
      </p>
      <img src="/pianocat.jpg" alt="Cat playing piano" className="img-fluid mb-4" />
    </>
  );
};

export default ExampleComponents;
