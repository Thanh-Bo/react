import React, { useState } from 'react';

// Inline CSS styles
const styles = {
    tabContainer: {
        display: 'flex',
        cursor: 'pointer',
    },
    tab: {
        padding: '10px 20px',
        color: 'white',
        fontWeight: 'bold',
        transition: 'background-color 0.3s',
    },
    tab1: {
        backgroundColor: '#8BC34A',
    },
    tab2: {
        backgroundColor: '#6A0DAD',
    },
    tab3: {
        backgroundColor: '#6A0DAD',
    },
    active: {
        backgroundColor: '#4CAF50',
    },
    content: {
        marginTop: '20px',
        fontSize: '16px',
        color: '#8B0000',
    }
};

// Tab component
const TabbedInterface = () => {
    const [activeTab, setActiveTab] = useState(1);

    // Function to render the content based on the active tab
    const renderContent = () => {
        switch (activeTab) {
            case 1:
                return "This is content for Tab 1";
            case 2:
                return "This is content for Tab 2";
            case 3:
                return "This is content for Tab 3";
            default:
                return null;
        }
    };

    return (
        <div>
            <div style={styles.tabContainer}>
                <div
                    style={{ ...styles.tab, ...styles.tab1, ...(activeTab === 1 ? styles.active : {}) }}
                    onClick={() => setActiveTab(1)}
                >
                    Tab 1
                </div>
                <div
                    style={{ ...styles.tab, ...styles.tab2, ...(activeTab === 2 ? styles.active : {}) }}
                    onClick={() => setActiveTab(2)}
                >
                    Tab 2
                </div>
                <div
                    style={{ ...styles.tab, ...styles.tab3, ...(activeTab === 3 ? styles.active : {}) }}
                    onClick={() => setActiveTab(3)}
                >
                    Tab 3
                </div>
            </div>
            <div style={styles.content}>
                {renderContent()}
            </div>
        </div>
    );
};

export default TabbedInterface;
