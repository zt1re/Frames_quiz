const find_missing_ranges = (frames) => {
    let gaps = [];
    
    // Sort frames array
    let sorted_frames = [...frames];
    for (let i = 0; i < sorted_frames.length - 1; i++) {
            for (let j = 0; j < sorted_frames.length - 1 - i; j++) {
                if (sorted_frames[j] > sorted_frames[j + 1]) {
                    let temp = sorted_frames[j];
                    sorted_frames[j] = sorted_frames[j + 1];
                    sorted_frames[j + 1] = temp;
                }
            }
        }
    
    // Find gaps
    let gaps_size = [];
    for (let i = 0; i < sorted_frames.length - 1; i++) {
        if((sorted_frames[i] + 1) !== sorted_frames[i+1]) {
            let gap = [sorted_frames[i] + 1, sorted_frames[i+1] - 1];
            gaps.push(gap);
            gaps_size.push(gap[1] - gap[0] + 1);
        }
    }

    // Find index of largest gap
    let largest_gap_index = 0;
    for(let i = 1; i < gaps_size.length; i++) {
        if(gaps_size[i] > gaps_size[largest_gap_index]) {
            largest_gap_index = i;
        }
    }

    // Count total missing numbers
    let count_missing_numbers = 0;
    for(let i = 0; i < gaps.length; i++) {
        count_missing_numbers += gaps[i][1] - gaps[i][0] + 1;
    }

    
    return  {
            "gaps": gaps,
            "longest_gap": gaps[largest_gap_index] || [],
            "missing_count": count_missing_numbers
        };
}
