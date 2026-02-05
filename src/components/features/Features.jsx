import React from "react";
import "./features.css";
import checkIcon from "../../assets/images/icons/card_1.svg";

// Features data
const featuresData = [
  {
    id: 1,
    title: "Save time and effort",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce quam orci nunc facilisis eget quam massa. Et mi pharetra morb",
    icon: checkIcon,
    altText: "Save time and effort icon",
  },
  {
    id: 2,
    title: "Improve your visibility",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce quam orci nunc facilisis eget quam massa. Et mi pharetra morb",
    icon: checkIcon,
    altText: "Improve your visibility icon",
  },
  {
    id: 3,
    title: "Build credibility",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce quam orci nunc facilisis eget quam massa. Et mi pharetra morb",
    icon: checkIcon,
    altText: "Build credibility icon",
  },
];

// Feature card component
const FeatureCard = ({ title, description, icon, altText }) => (
  <div className="col-lg-4 col-md-6">
    <div className="card">
      <div className="card-body">
        <img src={icon} alt={altText} className="card-icon" draggable="false" />
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
      </div>
    </div>
  </div>
);

// Features component
const Features = () => {
  return (
    <div className="card-area bg-color-white pt--100 pb--100 pb_sm--50">
      <div className="container">
        <div className="row">
          {featuresData.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              altText={feature.altText}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
