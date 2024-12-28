import cv2
import torch
from yolov5.models.common import DetectMultiBackend
from yolov5.utils.general import non_max_suppression, scale_boxes
from yolov5.utils.torch_utils import select_device

# Initialize YOLOv5 model
model_path = 'yolov5s.pt'  # Pretrained model path
device = select_device('')  # Automatically choose CPU or GPU
model = DetectMultiBackend(model_path, device=device)

# Load labels
labels = model.names

# Start webcam
cap = cv2.VideoCapture(0)

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break

    # Preprocess the frame for YOLOv5
    img = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    img_tensor = torch.from_numpy(img).permute(2, 0, 1).float() / 255.0
    img_tensor = img_tensor.unsqueeze(0).to(device)

    # Perform inference
    with torch.no_grad():
        pred = model(img_tensor)

    # Apply Non-Max Suppression
    pred = non_max_suppression(pred, conf_thres=0.25, iou_thres=0.45)[0]

    # Process detections
    if pred is not None and len(pred):
        pred[:, :4] = scale_boxes(img_tensor.shape[2:], pred[:, :4], frame.shape).round()

        for *xyxy, conf, cls in pred:
            x1, y1, x2, y2 = map(int, xyxy)  # Coordinates of the bounding box
            label = f"{labels[int(cls)]} ({conf:.2f})"

            # Draw bounding box and label
            cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
            cv2.putText(frame, label, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 2)

    # Display frame
    cv2.imshow('YOLOv5 Object Detection', frame)

    # Exit when 'q' is pressed
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
