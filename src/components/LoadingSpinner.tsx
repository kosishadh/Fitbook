export default function LoadingSpinner(){
    return(
        <div className="loading-spinner" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true"/>
            <span>Loading...</span>
        </div>
    );
}