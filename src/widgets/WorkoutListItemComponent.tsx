import type { Workout } from "../shared/models";



interface WorkoutListItemComponentProps {
    workout: Workout;
}

const WorkoutListItemComponent = (props: WorkoutListItemComponentProps) => {
    return (
        <>
            <tr className="transition-colors ease-in-out active:bg-accent hover:bg-accent-bg bg-surface cursor-pointer">
                <td>{props.workout.workoutName}</td>
                <td>{props.workout.reps.toString()}</td>
                <td>{props.workout.sets.toString()}</td>
                <td>{(props.workout.restTime / 1000).toString() + " sec"}</td>
                <td>{(props.workout.estimatedDuration / 1000 / 60).toString() + " min"}</td>
            </tr>
        </>
    );
};

export default WorkoutListItemComponent;