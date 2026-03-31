import { useState, useEffect } from "react";
import { AllCommunityModule, themeBalham, themeQuartz } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';
import { useNavigate } from "react-router-dom";
import { colorSchemeDark } from 'ag-grid-community';

const myTheme = themeQuartz.withPart(colorSchemeDark);


function App() {
  const [rowData, setRowData] = useState([]);
  const navigate= useNavigate();
  const columns = [
  { headerName: "Title", field: "title" },
  { headerName: "Category", field: "category" },
  { headerName: "Price ($)", field: "price" },
  { headerName: "Rating", field: "rating" },
  { headerName: "Remaining Stock", field: "stock" }
];

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setRowData(data.products));
  }, []);
  
 return (
  
  <AgGridProvider modules={[AllCommunityModule]}>
    <div
      style={{ height: "300px", width: "1024px" }}
    >
      <AgGridReact
        theme={myTheme}
        columnDefs={columns}
        rowData={rowData}
        pagination
        paginationPageSize={8}
         onRowClicked={row => navigate(`/product?title=${row.data.title}`)} 
      />
    </div>
  </AgGridProvider>
);
}
export default App
