"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronDown, Check, Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"

interface SelectContextValue {
  value: string
  onValueChange: (value: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  registerItem: (value: string, label: string) => void
  getItemLabel: (value: string) => string | undefined
  searchQuery: string
  setSearchQuery: (query: string) => void
  searchable?: boolean
}

const SelectContext = React.createContext<SelectContextValue | undefined>(undefined)

const useSelectContext = () => {
  const context = React.useContext(SelectContext)
  if (!context) {
    throw new Error("Select components must be used within Select")
  }
  return context
}

interface SelectProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
  searchable?: boolean
}

const Select = ({ value: controlledValue, defaultValue, onValueChange, children, searchable = false }: SelectProps) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue || "")
  const [open, setOpen] = React.useState(false)
  const [itemsMap, setItemsMap] = React.useState<Map<string, string>>(new Map())
  const [searchQuery, setSearchQuery] = React.useState("")
  const selectRef = React.useRef<HTMLDivElement>(null)

  const value = controlledValue !== undefined ? controlledValue : internalValue

  const handleValueChange = (newValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue)
    }
    onValueChange?.(newValue)
    setOpen(false)
    setSearchQuery("") // Reset search when value changes
  }

  const registerItem = React.useCallback((itemValue: string, label: string) => {
    setItemsMap((prev) => {
      const newMap = new Map(prev)
      newMap.set(itemValue, label)
      return newMap
    })
  }, [])

  const getItemLabel = React.useCallback(
    (itemValue: string) => {
      return itemsMap.get(itemValue)
    },
    [itemsMap]
  )

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setOpen(false)
        setSearchQuery("") // Reset search when closing
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [open])

  // Reset search when dropdown closes
  React.useEffect(() => {
    if (!open) {
      setSearchQuery("")
    }
  }, [open])

  return (
    <SelectContext.Provider
      value={{
        value,
        onValueChange: handleValueChange,
        open,
        onOpenChange: setOpen,
        registerItem,
        getItemLabel,
        searchQuery,
        setSearchQuery,
        searchable,
      }}
    >
      <div ref={selectRef} className="relative w-full">
        {children}
      </div>
    </SelectContext.Provider>
  )
}

interface SelectTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
}

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const { open, onOpenChange } = useSelectContext()

    return (
      <button
        type="button"
        ref={ref}
        className={cn(
          "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        onClick={() => onOpenChange(!open)}
        {...props}
      >
        {children}
        <ChevronDown
          className={cn(
            "h-4 w-4 opacity-50 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
    )
  }
)
SelectTrigger.displayName = "SelectTrigger"

interface SelectValueProps {
  placeholder?: string
  className?: string
}

const SelectValue = ({ placeholder, className }: SelectValueProps) => {
  const { value, getItemLabel } = useSelectContext()
  const displayValue = value ? getItemLabel(value) : ""

  return (
    <span className={cn("block truncate", className)}>
      {displayValue || placeholder}
    </span>
  )
}
SelectValue.displayName = "SelectValue"

interface SelectContentProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: "popper" | "item-aligned"
}

const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  ({ className, children, ...props }, ref) => {
    const { open, searchable } = useSelectContext()
    const contentRef = React.useRef<HTMLDivElement>(null)
    const triggerRef = React.useRef<HTMLElement | null>(null)
    const searchInputRef = React.useRef<HTMLInputElement>(null)

    React.useEffect(() => {
      if (open && contentRef.current) {
        // Find the trigger element
        const trigger = contentRef.current.closest(".relative")?.querySelector("button")
        if (trigger) {
          triggerRef.current = trigger
          const triggerWidth = trigger.offsetWidth
          if (contentRef.current) {
            contentRef.current.style.width = `${triggerWidth}px`
          }
        }
        // Focus search input if searchable
        if (searchable && searchInputRef.current) {
          setTimeout(() => {
            searchInputRef.current?.focus()
          }, 100)
        }
      }
    }, [open, searchable])

    if (!open) return null

    return (
      <div
        ref={(node) => {
          if (typeof ref === "function") {
            ref(node)
          } else if (ref) {
            ref.current = node
          }
          contentRef.current = node
        }}
        className={cn(
          "absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md",
          className
        )}
        {...props}
      >
        {searchable && <SelectSearch ref={searchInputRef} />}
        <div className="p-1 max-h-[300px] overflow-y-auto scrollbar-hide">{children}</div>
      </div>
    )
  }
)
SelectContent.displayName = "SelectContent"

type SelectGroupProps = React.HTMLAttributes<HTMLDivElement>

const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn("p-1 w-full", className)} {...props} />
  }
)
SelectGroup.displayName = "SelectGroup"

type SelectLabelProps = React.HTMLAttributes<HTMLDivElement>

const SelectLabel = React.forwardRef<HTMLDivElement, SelectLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("px-2 py-1.5 text-sm font-semibold", className)}
        {...props}
      />
    )
  }
)
SelectLabel.displayName = "SelectLabel"

type SelectSearchProps = React.InputHTMLAttributes<HTMLInputElement>

const SelectSearch = React.forwardRef<HTMLInputElement, SelectSearchProps>(
  ({ className, ...props }, ref) => {
    const { searchQuery, setSearchQuery } = useSelectContext()

    return (
      <div className="p-2 border-b sticky top-0 bg-popover z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input
            ref={ref}
            type="text"
            placeholder="Cari..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn("pl-9 pr-8 h-9", className)}
            onKeyDown={(e) => {
              // Prevent closing dropdown on Enter
              if (e.key === "Enter") {
                e.preventDefault()
              }
              // Prevent closing on Escape (let parent handle it)
              if (e.key === "Escape") {
                e.stopPropagation()
              }
            }}
            {...props}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Hapus pencarian"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    )
  }
)
SelectSearch.displayName = "SelectSearch"

interface SelectItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  ({ className, children, value, ...props }, ref) => {
    const { value: selectedValue, onValueChange, registerItem, searchQuery } = useSelectContext()
    const isSelected = selectedValue === value

    React.useEffect(() => {
      // Extract text from children
      if (typeof children === "string") {
        registerItem(value, children)
      } else {
        // For complex children, convert to string
        const textContent = String(children || value)
        registerItem(value, textContent)
      }
    }, [value, children, registerItem])

    // Filter items based on search query
    const itemLabel = typeof children === "string" ? children : String(children || value)
    const matchesSearch = !searchQuery || itemLabel.toLowerCase().includes(searchQuery.toLowerCase())

    if (!matchesSearch) return null

    return (
      <div
        ref={ref}
        data-select-value={value}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 hover:bg-accent hover:text-accent-foreground",
          isSelected && "bg-accent text-accent-foreground",
          className
        )}
        onClick={() => onValueChange(value)}
        {...props}
      >
        {isSelected && (
          <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
            <Check className="h-4 w-4" />
          </span>
        )}
        {children}
      </div>
    )
  }
)
SelectItem.displayName = "SelectItem"

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSearch,
}
