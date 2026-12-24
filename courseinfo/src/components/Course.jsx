import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";

const Course = ({ course }) => {
  const { id, name, parts } = course;
  return (
    <div>
      <Header name={name} />
      <Content parts={parts} />
      <Footer parts={parts} />
    </div>
  );
};

export default Course;
