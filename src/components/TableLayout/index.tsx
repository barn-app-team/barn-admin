import { ScrollArea, Table } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import React from "react";

type TableLayoutProps = {
  th: React.JSX.Element;
  rows: React.JSX.Element[];
  colSpan?: number;
  border?: boolean;
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
};

const TableLayout: React.FC<TableLayoutProps> = ({
  th,
  rows,
  colSpan = 7,
  border,
  pagination = true,
  nextHandler,
  prevHandler,
  paginationData,
}) => {
  return (
    <section>
      <div className="pt-4 overflow-scroll">
        <ScrollArea>
          <Table
            verticalSpacing="md"
            horizontalSpacing="md"
            className={`${border ? "border border-[#e6e9ed]" : ""}`}
          >
            <thead
              style={{
                backgroundColor: "#F0F2F5",
              }}
            >
              {th}
            </thead>

            {rows.length !== 0 ? (
              <>
                <tbody
                  style={{
                    backgroundColor: "#fff",
                  }}
                >
                  {rows}
                </tbody>
              </>
            ) : (
              <tbody
                style={{
                  backgroundColor: "#fff",
                }}
              >
                <tr>
                  <td colSpan={colSpan} className="text-center">
                    No data yet
                  </td>
                </tr>
              </tbody>
            )}
          </Table>

          {rows.length > 0 && pagination && (
            <div className="bg-white w-full">
              <div className="border-t" />

              <div className="flex items-center gap-6 justify-center py-6">
                {paginationData?.prevPageNumber !== null && (
                  <button
                    className="border rounded-lg text-[#344054]  border-[#D0D5DD] p-1 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:text-white"
                    onClick={prevHandler}
                    disabled={paginationData?.prevPageNumber === null}
                  >
                    <IconChevronLeft stroke={1.5} />
                  </button>
                )}

                {paginationData?.prevPageNumber && (
                  <span className="text-[#98A2B3]">
                    {paginationData?.prevPageNumber}
                  </span>
                )}
                <span className="text-black border rounded-lg  border-[#F56630] p-1 w-8 text-center">
                  {paginationData?.currentPageNumber}
                </span>
                {paginationData?.nextPageNumber && (
                  <span className="text-[#98A2B3]">
                    {paginationData?.nextPageNumber}
                  </span>
                )}

                {paginationData?.nextPageNumber !== null && (
                  <button
                    className="border rounded-lg text-[#344054]  border-[#D0D5DD] p-1 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:text-white"
                    onClick={nextHandler}
                    disabled={paginationData?.nextPageNumber === null}
                  >
                    <IconChevronRight stroke={1.5} />
                  </button>
                )}
              </div>
            </div>
          )}
        </ScrollArea>
      </div>
    </section>
  );
};

export default TableLayout;
