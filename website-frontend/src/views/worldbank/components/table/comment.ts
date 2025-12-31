// import { alpha } from "@mui/material/styles";
// import Box from "@mui/material/Box";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import TableSortLabel from "@mui/material/TableSortLabel";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Paper from "@mui/material/Paper";
// import Checkbox from "@mui/material/Checkbox";
// import IconButton from "@mui/material/IconButton";
// import Tooltip from "@mui/material/Tooltip";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Switch from "@mui/material/Switch";
// import DeleteIcon from "@mui/icons-material/Delete";
// import FilterListIcon from "@mui/icons-material/FilterList";
// import { visuallyHidden } from "@mui/utils";
// import { useMemo, useState } from "react";
// import { PrimaryButton } from "@react-pdf-viewer/core";

// function createData(id, documentTitle, date, documentType, documentLink) {
//     return {
//         id,
//         documentTitle,
//         date,
//         documentType,
//         documentLink,
//     };
// }

// const rows = [
//     createData(1, "asdasd", "Cupcake", 305, "asdasd"),
//     createData(2, "asdsad", "Donut", 23, "Asdasd"),
//     createData(3, "asdasd", "Eclair", 23, "asdasd"),
// ];

// function descendingComparator(a, b, orderBy) {
//     if (b[orderBy] < a[orderBy]) {
//         return -1;
//     }
//     if (b[orderBy] > a[orderBy]) {
//         return 1;
//     }
//     return 0;
// }

// function getComparator(order, orderBy) {
//     return order === "desc"
//         ? (a, b) => descendingComparator(a, b, orderBy)
//         : (a, b) => -descendingComparator(a, b, orderBy);
// }

// function stableSort(array, comparator) {
//     const stabilizedThis = array.map((el, index) => [el, index]);
//     stabilizedThis.sort((a, b) => {
//         const order = comparator(a[0], b[0]);
//         if (order !== 0) {
//             return order;
//         }
//         return a[1] - b[1];
//     });
//     return stabilizedThis.map((el) => el[0]);
// }

// const headCells = [
//     {
//         id: "Document_title",
//         label: "Document Title",
//     },
//     {
//         id: "date",
//         label: "DATE",
//     },
//     {
//         id: "TYPE",
//         label: "DOCUMENT TYPE",
//     },
// ];

// const EnhancedTableHead = (props) => {
//     const {
//         onSelectAllClick,
//         order,
//         orderBy,
//         numSelected,
//         rowCount,
//         onRequestSort,
//     } = props;
//     const createSortHandler = (property) => (event) => {
//         onRequestSort(event, property);
//     };

//     return (
//         <TableHead>
//             <TableRow>
//                 {headCells.map((headCell) => (
//                     <TableCell
//                         key={headCell.id}
//                         align='center'
//                         sortDirection={orderBy === headCell.id ? order : false}
//                     >
//                         <TableSortLabel
//                             active={orderBy === headCell.id}
//                             direction={orderBy === headCell.id ? order : "asc"}
//                             onClick={createSortHandler(headCell.id)}
//                         >
//                             {headCell.label}
//                             {orderBy === headCell.id ? (
//                                 <Box component='span' sx={visuallyHidden}>
//                                     {order === "desc"
//                                         ? "sorted descending"
//                                         : "sorted ascending"}
//                                 </Box>
//                             ) : null}
//                         </TableSortLabel>
//                     </TableCell>
//                 ))}
//             </TableRow>
//         </TableHead>
//     );
// };

// export default function EnhancedTable() {
//     const [order, setOrder] = useState("asc");
//     const [orderBy, setOrderBy] = useState("Document_title");
//     const [selected, setSelected] = useState([]);
//     const [page, setPage] = useState(0);
//     const [rowsPerPage, setRowsPerPage] = useState(rows.length);

//     const handleRequestSort = (event, property) => {
//         const isAsc = orderBy === property && order === "asc";
//         setOrder(isAsc ? "desc" : "asc");
//         setOrderBy(property);
//     };

//     const isSelected = (id) => selected.indexOf(id) !== -1;

//     // Avoid a layout jump when reaching the last page with empty rows.
//     const emptyRows =
//         page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

//     const visibleRows = useMemo(
//         () =>
//             stableSort(rows, getComparator(order, orderBy)).slice(
//                 page * rowsPerPage,
//                 page * rowsPerPage + rowsPerPage
//             ),
//         [order, orderBy, page, rowsPerPage]
//     );

//     return (
//         <Box sx={{ maxWidth: "100vw", overflowX: scroll }}>
//             <Paper sx={{ maxWidth: "100vw", mb: 2 }}>
//                 <TableContainer sx={{ pl: 5 }}>
//                     <Table
//                         sx={{
//                             minWidth: { md: 750 },
//                         }}
//                         aria-labelledby='tableTitle'
//                         size={"medium"}
//                     >
//                         <EnhancedTableHead
//                             order={order}
//                             orderBy={orderBy}
//                             onRequestSort={handleRequestSort}
//                             rowCount={rows.length}
//                         />
//                         <TableBody>
//                             {visibleRows.map((row, index) => {
//                                 const isItemSelected = isSelected(row.id);
//                                 const labelId = `enhanced-table-checkbox-${index}`;

//                                 return (
//                                     <TableRow hover tabIndex={-1} key={row.id}>
//                                         <TableCell
//                                             component='th'
//                                             scope='row'
//                                             padding='none'
//                                         >
//                                             <a
//                                                 href={`https//:${row.documentLink}`}
//                                                 target='_blank'
//                                                 sx={{ color: "blue" }}
//                                             >
//                                                 {row.documentTitle}
//                                             </a>
//                                         </TableCell>
//                                         <TableCell align='center'>
//                                             {row.date}
//                                         </TableCell>
//                                         <TableCell align='center'>
//                                             {row.documentType}
//                                         </TableCell>
//                                     </TableRow>
//                                 );
//                             })}
//                         </TableBody>
//                     </Table>
//                 </TableContainer>
//             </Paper>
//         </Box>
//     );
// }

const headers = [];
