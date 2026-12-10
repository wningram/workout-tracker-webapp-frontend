export interface ColumnDefinition {
    text: string;
    widthCss?: string;
}

interface TableComponentProps {
    columns: ColumnDefinition[];
    rowData: any[][];
    rowClickedCallback: (ndx: number, row: Record<string, any>) => void;
}

const TableComponent = (props?: TableComponentProps) => {
    return (
        <>
            <table>
                <colgroup>
                    {
                        props?.columns.map((val) => {
                            return <col key={val.text} className={val.widthCss || 'w-auto'} />
                        })
                    }
                </colgroup>
                <thead>
                    <tr>
                        {
                            props ? (
                                props.columns.map((val) => {
                                    return <th key={val.text} scope="col">{val.text}</th>
                                })
                            ) : (
                                <th scope='col'>Message</th>
                            )
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        props ? (
                            props.rowData.map((row, ndx) => {
                                return (
                                    <tr key={ndx} className="transition-colors ease-in-out active:bg-accent hover:bg-accent-bg bg-surface cursor-pointer">
                                        {
                                            row.map((col, ndx) => {
                                                return <td key={ndx}>{col}</td>
                                            })
                                        }
                                    </tr>
                                )
                            })
                        ) : (
                            <tr><td>No data.</td></tr>
                        )
                    }
                </tbody>
            </table>
        </>
    )

}

export default TableComponent;