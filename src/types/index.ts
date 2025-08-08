export interface ButtonConfig {
    title?: string;
    color: string;
    hyperlink: string;
}

export interface DashboardCellProps {
    config: ButtonConfig;
    cellId?: number ;
}
