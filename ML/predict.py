import torch
from PIL import Image
from preprocessing import get_test_transforms
from model import EfficientNetModel


DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")


def load_model(model_path, num_classes):
    model = EfficientNetModel(num_classes=num_classes)
    model.load_state_dict(torch.load(model_path, map_location=DEVICE))
    model.to(DEVICE)
    model.eval()
    return model


def predict_image(model, image_path):
    transform = get_test_transforms()
    image = Image.open(image_path).convert("RGB")
    image = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        outputs = model(image)
        _, predicted = torch.max(outputs, 1)

    return predicted.item()
