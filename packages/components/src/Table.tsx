import type { KeyboardEvent, ReactNode, Ref } from 'react'
import { forwardRef, isValidElement } from 'react'

import type { SxProps, TableProps as MuiTableProps, Theme } from '@mui/material'
import {
  Paper,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'

import EmptyState from './EmptyState'
import type { EmptyStateProps } from './EmptyState'
import Skeleton from './Skeleton'

export interface TableColumn<T> {
  /**
   * Unique column identifier. Also used as the default row key when `accessor` is omitted.
   */
  id: string
  /**
   * Header label.
   */
  label: ReactNode
  /**
   * Cell alignment.
   */
  align?: 'inherit' | 'left' | 'center' | 'right' | 'justify'
  /**
   * Column width.
   */
  width?: number | string
  /**
   * Minimum column width.
   */
  minWidth?: number | string
  /**
   * Field name or getter used when `render` is omitted.
   */
  accessor?: keyof T | ((row: T) => ReactNode)
  /**
   * Custom cell renderer.
   */
  render?: (row: T, rowIndex: number) => ReactNode
}

export interface TableProps<T> {
  /**
   * Column definitions.
   */
  columns: TableColumn<T>[]
  /**
   * Row data.
   */
  rows: T[]
  /**
   * Stable row key. Defaults to the row index.
   */
  getRowId?: (row: T, index: number) => string | number
  /**
   * Shows skeleton placeholder rows.
   */
  loading?: boolean
  /**
   * Number of skeleton rows while `loading` is true.
   */
  loadingRowCount?: number
  /**
   * Empty view. Pass an `EmptyState` props object or a custom node.
   */
  emptyState?: ReactNode | EmptyStateProps
  /**
   * Fired when a body row is clicked or activated with the keyboard.
   */
  onRowClick?: (row: T, index: number) => void
  /**
   * Highlight rows on hover. Defaults to `true` when `onRowClick` is set.
   */
  hover?: boolean
  /**
   * Stick the header while the body scrolls.
   */
  stickyHeader?: boolean
  /**
   * Table density.
   */
  size?: MuiTableProps['size']
  /**
   * Max height of the scroll container. Useful with `stickyHeader`.
   */
  maxHeight?: number | string
  /**
   * Accessible name for the table.
   */
  'aria-label'?: string
  sx?: SxProps<Theme>
  className?: string
}

const isEmptyStateProps = (value: ReactNode | EmptyStateProps): value is EmptyStateProps => {
  if (value == null || typeof value !== 'object' || Array.isArray(value) || isValidElement(value)) {
    return false
  }

  return true
}

const getCellContent = <T,>(column: TableColumn<T>, row: T, rowIndex: number): ReactNode => {
  if (column.render) {
    return column.render(row, rowIndex)
  }

  if (typeof column.accessor === 'function') {
    return column.accessor(row)
  }

  const key = (column.accessor ?? column.id) as keyof T
  const value = row[key]

  if (value == null) {
    return null
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }

  return value as ReactNode
}

const TableInner = <T,>(
  {
    columns,
    rows,
    getRowId,
    loading = false,
    loadingRowCount = 5,
    emptyState,
    onRowClick,
    hover,
    stickyHeader = false,
    size = 'medium',
    maxHeight,
    sx,
    className,
    'aria-label': ariaLabel,
  }: TableProps<T>,
  ref: Ref<HTMLDivElement>
) => {
  const isHoverEnabled = hover ?? Boolean(onRowClick)
  const isInteractive = Boolean(onRowClick)
  const showEmpty = !loading && rows.length === 0
  const columnCount = Math.max(columns.length, 1)

  const handleRowClick = (row: T, index: number) => {
    onRowClick?.(row, index)
  }

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: T, index: number) => {
    if (!onRowClick) {
      return
    }

    if (event.key !== 'Enter' && event.key !== ' ') {
      return
    }

    event.preventDefault()
    onRowClick(row, index)
  }

  const renderEmptyState = () => {
    if (emptyState == null) {
      return <EmptyState compact title='No data' description='There are no rows to display.' />
    }

    if (isEmptyStateProps(emptyState)) {
      return <EmptyState compact {...emptyState} />
    }

    return emptyState
  }

  return (
    <TableContainer
      ref={ref}
      className={className}
      component={Paper}
      variant='outlined'
      sx={{
        maxHeight,
        borderColor: 'divider',
        boxShadow: 'none',
        ...sx,
      }}
    >
      <MuiTable stickyHeader={stickyHeader} size={size} aria-label={ariaLabel} aria-busy={loading || undefined}>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                align={column.align}
                sx={{ width: column.width, minWidth: column.minWidth }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading
            ? Array.from({ length: loadingRowCount }).map((_, rowIndex) => (
                <TableRow key={`table-skeleton-${rowIndex}`}>
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align}>
                      <Skeleton width='80%' />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : null}

          {showEmpty ? (
            <TableRow>
              <TableCell colSpan={columnCount} sx={{ p: 0 }}>
                {renderEmptyState()}
              </TableCell>
            </TableRow>
          ) : null}

          {!loading && !showEmpty
            ? rows.map((row, rowIndex) => {
                const rowId = getRowId?.(row, rowIndex) ?? rowIndex

                return (
                  <TableRow
                    key={rowId}
                    hover={isHoverEnabled}
                    onClick={isInteractive ? () => handleRowClick(row, rowIndex) : undefined}
                    onKeyDown={isInteractive ? (event) => handleRowKeyDown(event, row, rowIndex) : undefined}
                    tabIndex={isInteractive ? 0 : undefined}
                    sx={isInteractive ? { cursor: 'pointer' } : undefined}
                  >
                    {columns.map((column) => (
                      <TableCell key={column.id} align={column.align}>
                        {getCellContent(column, row, rowIndex)}
                      </TableCell>
                    ))}
                  </TableRow>
                )
              })
            : null}
        </TableBody>
      </MuiTable>
    </TableContainer>
  )
}

const Table = forwardRef(TableInner) as <T>(
  props: TableProps<T> & { ref?: Ref<HTMLDivElement> }
) => ReturnType<typeof TableInner>

;(Table as { displayName?: string }).displayName = 'Table'

export default Table
