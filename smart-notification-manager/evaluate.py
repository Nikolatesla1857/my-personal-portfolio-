"""Run python evaluate.py for a small held-out category evaluation."""
from backend import model, classify

TEST = [
 ("college assignment submission", "Academic"),
 ("professor announced exam", "Academic"),
 ("client requested project report", "Work"),
 ("office interview scheduled", "Work"),
 ("bank invoice payment", "Finance"),
 ("salary payment received", "Finance"),
 ("family birthday dinner", "Personal"),
 ("friend sent party invitation", "Personal"),
 ("shopping coupon discount", "Promotion"),
 ("limited sale offer", "Promotion"),
]

def main():
    correct = 0
    for text, expected in TEST:
        actual = model.predict(text)
        correct += actual == expected
        print(f"{text}: {actual} (expected {expected})")
    print(f"Category accuracy: {correct}/{len(TEST)} = {correct/len(TEST):.1%}")
    print("Small illustrative test set; not a production accuracy estimate.")
    assert classify("urgent payment today")["priority"] == "High"
    assert classify("reminder tomorrow")["priority"] == "Medium"
    assert model.predict("xyzzy") == "Other"

if __name__ == "__main__":
    main()
