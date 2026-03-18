from collections import Counter

def classify_logs(logs):

    errors = []
    warnings = []
    info = []

    for log in logs:

        log_upper = log.upper()   # convert log to uppercase

        if "ERROR" in log_upper:
            errors.append(log)

        elif "WARNING" in log_upper:
            warnings.append(log)

        elif "INFO" in log_upper:
            info.append(log)

    return errors, warnings, info


def count_errors(errors):

    cleaned = []

    for e in errors:

        parts = e.strip().split(" ")

        message = " ".join(parts[4:])  # only error message

        cleaned.append(message)

    return Counter(cleaned)


def service_error_count(errors):

    services = []

    for e in errors:

        parts = e.strip().split(" ")

        if len(parts) > 3:
            services.append(parts[3])   # service name

    return Counter(services)

def error_timeline(errors):

    timeline = []

    for e in errors:

        parts = e.split(" ")

        if len(parts) >= 2:

            timestamp = parts[0] + " " + parts[1]

            minute = timestamp[:16]

            timeline.append(minute)

    return Counter(timeline)
def root_cause_analysis(error_frequency, service_error_distribution):

    most_frequent_error = None
    most_failing_service = None

    if error_frequency:
        most_frequent_error = max(error_frequency, key=error_frequency.get)

    if service_error_distribution:
        most_failing_service = max(service_error_distribution, key=service_error_distribution.get)

    possible_root_cause = most_frequent_error

    return {
        "most_frequent_error": most_frequent_error,
        "most_failing_service": most_failing_service,
        "possible_root_cause": possible_root_cause
    }
import re
from collections import Counter

def detect_error_patterns(errors):

    patterns = []

    for e in errors:

        parts = e.strip().split(" ")

        # extract only error message part
        message = " ".join(parts[4:])

        # replace numbers with *
        message = re.sub(r'\d+', '*', message)

        patterns.append(message)

    return Counter(patterns)