import { Button, Card, LinkBox } from "@pisagor/react";
import { productCardBlock } from "#/styles/recipes/card";

const styles = productCardBlock();

export function ProductCard() {
  return (
    <LinkBox>
      <Card className={styles.root()}>
        <Card.Media className={styles.media()} variant="image">
          {/* Image goes here */}
        </Card.Media>
        <Card.Header>
          <Card.Title>
            <LinkBox.Overlay href="https://example.com/products/living-room-sofa">
              Living room sofa
            </LinkBox.Overlay>
          </Card.Title>
          <Card.Description>
            Soft lines and easy depth for modern living spaces.
          </Card.Description>
        </Card.Header>
        <Card.Footer className={styles.footer()}>
          <Button className={styles.action()} variant="outline">
            Add to cart
          </Button>
          <Button className={styles.action()}>Buy now</Button>
        </Card.Footer>
      </Card>
    </LinkBox>
  );
}
