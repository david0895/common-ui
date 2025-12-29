import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Box, styled } from '@mui/material';

// Styled Item
const SortableItemContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isDragging'
})<{ isDragging?: boolean }>(({ theme, isDragging }) => ({
    padding: '12px 16px',
    marginBottom: 8,
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    cursor: 'grab',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    boxShadow: isDragging ? theme.shadows[4] : 'none',
    opacity: isDragging ? 0.8 : 1,
    zIndex: isDragging ? 1000 : 'auto',
    '&:active': {
        cursor: 'grabbing',
    }
}));

// Individual Sortable Item Wrapper
interface SortableItemProps {
    id: string;
    children: React.ReactNode;
}

function SortableItem({ id, children }: SortableItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <SortableItemContainer
            ref={setNodeRef}
            style={style}
            isDragging={isDragging}
            {...attributes}
            {...listeners}
        >
            <i className="fas fa-grip-vertical" style={{ color: '#bdbdbd', cursor: 'grab' }} />
            <Box flex={1}>
                {children}
            </Box>
        </SortableItemContainer>
    );
}

// Generic Props
export interface SortableListProps<T> {
    items: T[];
    keyField?: keyof T; // defaults to 'id'
    renderItem: (item: T, index: number) => React.ReactNode;
    onDragEnd: (items: T[]) => void;
}

// Ensure items have ID for dnd-kit
export function SortableList<T extends { [key: string]: any }>(props: SortableListProps<T>) {
    const { items, keyField = 'id', renderItem, onDragEnd } = props;

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = items.findIndex((item) => String(item[keyField]) === active.id);
            const newIndex = items.findIndex((item) => String(item[keyField]) === over.id);

            const newItems = arrayMove(items, oldIndex, newIndex);
            onDragEnd(newItems);
        }
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={items.map(item => String(item[keyField]))}
                strategy={verticalListSortingStrategy}
            >
                <Box>
                    {items.map((item, index) => (
                        <SortableItem key={String(item[keyField])} id={String(item[keyField])}>
                            {renderItem(item, index)}
                        </SortableItem>
                    ))}
                </Box>
            </SortableContext>
        </DndContext>
    );
}
