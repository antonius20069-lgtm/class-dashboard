import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ListView } from "@/components/refine-ui/views/list-view";
import { CreateButton } from "@/components/refine-ui/buttons/create";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { ShowButton } from "@/components/refine-ui/buttons/show";

import { Subject } from "@/types";
import { DEPARTMENT_OPTIONS } from "@/constants";

const SubjectsList = () => {
const [search, setSearch] = useState("")
    const [selectDepartment, SetselectDepartment] =  useState("all")
    const departmentFlter = selectDepartment == "all" ?[]: [
        {field: "department", operator: "eq" as const ,value :selectDepartment },
    ]

    const searchFlte=search ? [{field:"name", operator:"eq" as const ,value :search}] :[]
    const subjectTable = useTable<Subject>({
        columns: useMemo<ColumnDef<Subject>[]>(()=>[
                {
                    id: "code",
                    accessorKey: "code",
                    size: 100,
                    header: () => <p className="column-title ml-2">Code</p>,
                    cell: ({ getValue }) => <Badge>{getValue<string>()}</Badge>,
                },
                {
                    id: "name",
                    accessorKey: "name",
                    size: 200,
                    header: () => <p className="column-title">Name</p>,
                    cell: ({ getValue }) => (
                        <span className="text-foreground">{getValue<string>()}</span>
                    ),
                    filterFn: "includesString",
                },
                {
                    id: "department",
                    accessorKey: "department.name",
                    size: 200,
                    header: () => <p className="column-title">Department</p>,
                    cell: ({ getValue }) => (
                        <Badge variant="secondary">{getValue<string>()}</Badge>
                    ),
                },
                {
                    id: "description",
                    accessorKey: "description",
                    size: 300,
                    header: () => <p className="column-title">Description</p>,
                    cell: ({ getValue }) => (
                        <span className="truncate line-clamp-2">{getValue<string>()}</span>
                    ),
                },
                {
                    id: "details",
                    size: 140,
                    header: () => <p className="column-title">Details</p>,
                    cell: ({ row }) => (
                        <ShowButton
                            resource="subjects"
                            recordItemId={row.original.id}
                            variant="outline"
                            size="sm"
                        >
                            View
                        </ShowButton>
                    ),
                },
            ],
            []),
        refineCoreProps:{
            resource:"subjects",
            pagination:{pageSize:10 ,mode:'server'},
            filters:{
permanent:[... departmentFlter , ... searchFlte]
            },
            sorters: {
                initial:[{
                    field:'id',order:"desc"
                }]
            }
        }

    })

    return (

        <ListView>
            <Breadcrumb/>
            <h1 className="page-title">subjects</h1>
          <div className="intro-row">
              <p> Quick access to essential metrics and management tools</p>
              <div className="actions-row">
                     <div className="search-field" >
                         <Search className="search-icon"/>
                         <input type="text"
                                placeholder="Search by name ..."
                                className=" rounded-2xl pl-10 w-full"
                                value={search}
                         onChange={(e) => setSearch(e.target.value)}/>

                     </div>
<div className="flex gap-2.5 w-full sm:w-auto">
    <Select
        value={selectDepartment}
        onValueChange={SetselectDepartment}
    >
        <SelectTrigger className="" >
            <SelectValue  placeholder="filter by department ..." />

        </SelectTrigger>

        <SelectContent>
            <SelectItem   value='all'>
                 all departments
            </SelectItem>
            {DEPARTMENT_OPTIONS.map(e=>(
                <SelectItem  key={e.value}  value={e.value}>
                    {e.label}
                    </SelectItem>
            ))}
        </SelectContent>

    </Select>
    <CreateButton/>
</div>


              </div>
          </div>

            <DataTable table={subjectTable}/>
        </ListView>


    )
}
export default SubjectsList