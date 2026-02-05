import React from "react";

const StatusDetailItem = ({title, date, description, isComplete}) => (
    <div className="status-details">
        <h3 className={`status-title ${isComplete ? "complete" : ""}`}>
            {title} {isComplete && <span>Database maintenance</span>}
        </h3>
        <div className="status-details-inner">
            <p className="status-date">{date}</p>
            <p className="status-dec">{description}</p>
        </div>
    </div>
);

const StatusContainer = ({date, details}) => (
    <div className="status-container-wrapper">
        <div className="status-header">
            <h2 className="status-title">{date}</h2>
        </div>
        {details.map((detail, index) => (
            <StatusDetailItem
                key={index}
                title={detail.title}
                date={detail.date}
                description={detail.description}
                isComplete={detail.isComplete}
            />
        ))}
    </div>
);

const MaintenanceStatus = () => {
    const statusData = [
        {
            date: "18 September 2024",
            details: [{title: "No incidents reported.", date: "", description: ""}],
        },
        {
            date: "17 September 2024",
            details: [
                {
                    title: "Event Collection Outage",
                    date: "Sep 17, 14:02 - 15:32 PDT",
                    description: "All the issues should have been resolved now.",
                },
                {
                    title: "Completed",
                    date: "Sep 17, 14:02 - 15:32 PDT",
                    description: "The scheduled maintenance has been completed.",
                    isComplete: true,
                },
            ],
        },
        {
            date: "16 September 2024",
            details: [
                {
                    title: "Charts are Slow to Load or Unavailable",
                    date: "Sep 16, 14:02 - 15:32 PDT",
                    description: "All the issues should have been resolved now.",
                },
                {
                    title: "Completed",
                    date: "Sep 16, 14:02 - 15:32 PDT",
                    description: "All related services are checked and working as intended.",
                    isComplete: true,
                },
            ],
        },
    ];

    return (
        <div className="platform-status-area pt--50 pb--50">
            <div className="container">
                <div className="row">
                    <div className="status-container">
                        {statusData.map((status, index) => (
                            <StatusContainer key={index} date={status.date} details={status.details}/>
                        ))}
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="incident-history d-grid gap-2">
                            <button className="btn btn-outline-primary">Incident History</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MaintenanceStatus;
