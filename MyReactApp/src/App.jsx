import React, { useState, useRef } from 'react';

function SimplestDragList() {
    // 1. Initial State
    const [courses, setCourses] = useState([
        'Course A',
        'Course B',
        'Course C',
        'Course D',
        'Course E',
    ]);
    
    // 2. Ref to track the index of the item being dragged
    const dragItemIndex = useRef(null);

    // 3. Logic to swap items when one is dragged over another
    const handleReorder = (e, index) => {
        e.preventDefault(); 

        if (index !== dragItemIndex.current) {
            
            let newCourses = [...courses];
            
            // Remove the dragged item
            const [movedItem] = newCourses.splice(dragItemIndex.current, 1);
            
            // Insert it at the new position
            newCourses.splice(index, 0, movedItem);
            
            setCourses(newCourses);
            
            // Update the index of the dragged item
            dragItemIndex.current = index;
        }
    };

    // 4. Cleanup function after the drag is finished
    const handleDragEnd = (e) => {
        e.currentTarget.style.backgroundColor = '#f0f0f0';
        dragItemIndex.current = null;
    };

    return (
        <div style={{ padding: '10px', fontFamily: 'sans-serif' }}>
            <h3>Simplest Drag & Drop List</h3>
            <ul style={{ listStyle: 'none', padding: 0, width: '250px' }}>
                {courses.map((course, index) => (
                    <li
                        key={course}
                        draggable
                        // Basic styling for the list item
                        style={{ 
                            padding: '8px', 
                            margin: '4px 0', 
                            backgroundColor: '#f0f0f0', 
                            border: '1px solid #ccc', 
                            cursor: 'move' 
                        }}
                        
                        // Set the index when dragging starts and apply a temporary style
                        onDragStart={(e) => {
                            dragItemIndex.current = index;
                            e.currentTarget.style.backgroundColor = '#d3e0f0';
                        }}
                        
                        // Call reorder logic when dragged over another item
                        onDragOver={(e) => handleReorder(e, index)}
                        
                        // Clean up style and ref when drag ends
                        onDragEnd={handleDragEnd}
                    >
                        {`${index + 1}. ${course}`}
                    </li>
                ))}
            </ul>
            
            {/* Display the updated order */}
            <div style={{ marginTop: '15px', padding: '10px', border: '1px solid green' }}>
                **Current Order:**
                <pre>{courses.map((c, i) => `${i + 1}. ${c}`).join('\n')}</pre>
            </div>
        </div>
    );
}

export default SimplestDragList;